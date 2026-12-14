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
        onView={dialogs.openView}
        onEdit={dialogs.openEdit}
        onToggle={dialogs.setToggleItem}
      />
      <EntityDialogs
        dialogs={dialogs}
        createTitle="Nuevo cliente"
        editTitle="Editar cliente"
        detailTitle={(record) => record.name}
        detailFields={(record) => [
          { label: 'Nombre', value: record.name },
          {
            label: 'Documento',
            value: [record.document_type, record.document_number].filter(Boolean).join(' ') || null
          },
          { label: 'NIT', value: record.nit },
          { label: 'Razón social', value: record.business_name },
          { label: 'Teléfono', value: record.phone },
          { label: 'Correo', value: record.email },
          { label: 'Dirección', value: record.address },
          { label: 'Notas', value: record.notes },
          { label: 'Estado', value: record.active ? 'Activo' : 'Inactivo' }
        ]}
        renderDetailExtra={(record) =>
          record.photo_url ? (
            <div className="mt-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">Foto</p>
              <img
                src={record.photo_url}
                alt={`Foto de ${record.name}`}
                className="mt-2 h-28 w-28 rounded border border-[var(--border)] object-cover"
              />
            </div>
          ) : null
        }
        renderForm={(record, close) => <CustomerForm record={record} onSuccess={close} onCancel={close} />}
      />
    </AppLayout>
  );
}
