import { Head, useForm, usePage } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { useState } from 'react';
import { FormErrorSummary } from '@/Components/Catalog/FormErrorSummary';
import AppLayout from '@/Components/Layouts/AppLayout';
import { Card } from '@/Components/ui/Card';
import sales from '@/routes/sales';
import type { PageProps } from '@/Types/app';
import { PosCart } from './PosCart';
import { PosCatalog } from './PosCatalog';
import { PosCheckout } from './PosCheckout';
import { PosCreditFields } from './PosCreditFields';
import { PosSaleFields } from './PosSaleFields';
import { buildCreditPayload, defaultCreditValues, validateCreditTerms } from './posCredit';
import { buildPayments, defaultWarehouse, tenderedAmount, today, toNumber, validatePosSale } from './posUtils';
import { SalesTabs } from './SalesTabs';
import { usePosCart } from './usePosCart';
import type {
  CreditDefaults,
  CreditFormValues,
  PaymentMethod,
  PosCombo,
  PosCustomer,
  PosFormValues,
  PosProduct,
  PosService,
  PosWarehouse,
  QrConfig
} from './types';

type Props = {
  customers: PosCustomer[];
  warehouses: PosWarehouse[];
  products: PosProduct[];
  combos: PosCombo[];
  services: PosService[];
  qr: QrConfig;
  creditDefaults: CreditDefaults;
};

export default function SalesPos({ customers, warehouses, products, combos, services, qr, creditDefaults }: Props) {
  const { preferences } = usePage<PageProps>().props;
  const form = useForm<PosFormValues>({
    customer_id: '',
    warehouse_id: defaultWarehouse(warehouses, preferences?.default_warehouse_id),
    sale_date: today(),
    discount: '0',
    amount_tendered: '',
    notes: ''
  });
  const [search, setSearch] = useState('');
  const [method, setMethod] = useState<PaymentMethod>('cash');
  const [cash, setCash] = useState('');
  const [qrAmount, setQrAmount] = useState('');
  const [reference, setReference] = useState('');
  const [creditEnabled, setCreditEnabled] = useState(false);
  const [credit, setCredit] = useState<CreditFormValues>(() => defaultCreditValues(creditDefaults, today()));
  const warehouseId = Number(form.data.warehouse_id);
  const {
    items,
    total,
    clientError,
    setClientError,
    addItem,
    updateQuantity,
    updateDiscount,
    removeItem,
    changeWarehouse,
    ensureStock
  } = usePosCart({
    products,
    combos,
    warehouseId,
    discount: form.data.discount,
    onWarehouseChange: (value) => form.setData('warehouse_id', value)
  });

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setClientError(null);
    if (!ensureStock()) return;
    if (creditEnabled && form.data.customer_id === '') {
      setClientError('Selecciona un cliente registrado para la venta a crédito.');

      return;
    }
    if (creditEnabled) {
      const creditError = validateCreditTerms(total, form.data.sale_date, credit);
      if (creditError !== null) {
        setClientError(creditError);

        return;
      }
    }
    const payTotal = creditEnabled ? toNumber(credit.down_payment) : total;
    const validation = validatePosSale({
      items,
      total,
      discount: form.data.discount,
      method,
      cash,
      qr: qrAmount,
      reference,
      amountTendered: form.data.amount_tendered,
      payTotal
    });
    if (validation !== null) {
      setClientError(validation);

      return;
    }
    const tendered = tenderedAmount(method, payTotal, form.data.amount_tendered, cash);
    const payments = buildPayments(method, payTotal, cash, qrAmount, reference);
    form.transform((data) => ({
      ...data,
      payment_type: creditEnabled ? 'credit' : 'cash',
      amount_tendered: tendered.toFixed(2),
      items: items.map((line) => ({
        item_type: line.item_type,
        item_id: line.item_id,
        quantity: line.quantity,
        discount: line.discount
      })),
      payments,
      ...(creditEnabled ? { credit: buildCreditPayload(credit) } : {})
    }));
    form.submit('post', sales.store().url, { preserveScroll: true });
  };

  return (
    <AppLayout title="Nueva venta">
      <Head title="Nueva venta" />
      <SalesTabs />
      <form className="space-y-4" onSubmit={submit} noValidate>
        <FormErrorSummary errors={form.errors} />
        {clientError ? (
          <p role="alert" className="rounded-lg border border-[var(--danger)] p-3 text-sm text-[var(--danger)]">
            {clientError}
          </p>
        ) : null}
        <PosSaleFields
          customers={customers}
          warehouses={warehouses}
          values={form.data}
          errors={form.errors}
          onChange={(key, value) => (key === 'warehouse_id' ? changeWarehouse(value) : form.setData(key, value))}
        />
        <div className="grid gap-4 xl:grid-cols-[2fr_1fr]">
          <Card title="Catálogo">
            <PosCatalog
              products={products}
              combos={combos}
              services={services}
              warehouseId={warehouseId}
              search={search}
              onSearch={setSearch}
              onAdd={addItem}
            />
          </Card>
          <div className="space-y-4">
            <Card title="Carrito">
              <PosCart
                items={items}
                discount={form.data.discount}
                onDiscountChange={(value) => form.setData('discount', value)}
                onLineDiscountChange={updateDiscount}
                onQuantityChange={updateQuantity}
                onRemove={removeItem}
              />
            </Card>
            <PosCreditFields
              total={total}
              enabled={creditEnabled}
              values={credit}
              errors={form.errors}
              onEnabledChange={setCreditEnabled}
              onChange={(key, value) => setCredit((current) => ({ ...current, [key]: value }) as CreditFormValues)}
            />
            <PosCheckout
              method={method}
              total={creditEnabled ? toNumber(credit.down_payment) : total}
              totalLabel={creditEnabled ? 'Cuota inicial' : 'Total'}
              cash={cash}
              qr={qrAmount}
              reference={reference}
              amountTendered={form.data.amount_tendered}
              config={qr}
              errors={form.errors}
              processing={form.processing}
              disabled={warehouseId <= 0}
              onMethodChange={setMethod}
              onCashChange={setCash}
              onQrChange={setQrAmount}
              onReferenceChange={setReference}
              onAmountTenderedChange={(value) => form.setData('amount_tendered', value)}
            />
          </div>
        </div>
      </form>
    </AppLayout>
  );
}
