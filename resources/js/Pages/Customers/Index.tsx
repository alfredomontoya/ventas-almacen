import { Head } from '@inertiajs/react';
import AppLayout from '@/Components/Layouts/AppLayout';
import type { Filters } from '@/Components/Catalog/types';
import { EntityDialogs } from '@/Components/Phase4/EntityDialogs';
import type { CustomerRecord } from '@/Components/Phase4/types';
import { useEntityDialogs } from '@/Components/Phase4/useEntityDialogs';
import { useCan } from '@/Lib/can';
import customerRoutes from '@/routes/customers';
import type { Paginated } from '@/Types/app';
import { CustomerForm } from './CustomerForm';
import { CustomerList } from './CustomerList';

type Props = {
  customers: Paginated<CustomerRecord>;
  filters: Filters;
};

export default function CustomersIndex({ customers: records, filters }: Props) {
  const can = useCan();
  const dialogs = useEntityDialogs<CustomerRecord>(customerRoutes.toggle);

  return (
    <AppLayout title="Clientes">
      <Head title="Clientes" />
      <CustomerList
        records={records}
        filters={filters}
        routes={customerRoutes}
        canCreate={can('customers.create')}
        canEdit={can('customers.edit')}
        canToggle={can('customers.toggle')}
        onCreate={dialogs.openCreate}
        onEdit={dialogs.openEdit}
        onToggle={dialogs.setToggleItem}
      />
      <EntityDialogs
        dialogs={dialogs}
        createTitle="Nuevo cliente"
        editTitle="Editar cliente"
        renderForm={(record, close) => <CustomerForm record={record} onSuccess={close} onCancel={close} />}
      />
    </AppLayout>
  );
}
