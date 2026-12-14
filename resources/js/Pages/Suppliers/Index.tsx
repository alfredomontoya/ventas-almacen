import { Head } from '@inertiajs/react';
import type { Filters } from '@/Components/Catalog/types';
import AppLayout from '@/Components/Layouts/AppLayout';
import { EntityDialogs } from '@/Components/Phase4/EntityDialogs';
import type { SupplierRecord } from '@/Components/Phase4/types';
import { useEntityDialogs } from '@/Components/Phase4/useEntityDialogs';
import { useCan } from '@/Lib/can';
import supplierRoutes from '@/routes/suppliers';
import type { Paginated } from '@/Types/app';
import { SupplierForm } from './SupplierForm';
import { SupplierList } from './SupplierList';

type Props = {
  suppliers: Paginated<SupplierRecord>;
  filters: Filters;
};

export default function SuppliersIndex({ suppliers: records, filters }: Props) {
  const can = useCan();
  const dialogs = useEntityDialogs<SupplierRecord>(supplierRoutes.toggle);

  return (
    <AppLayout title="Proveedores">
      <Head title="Proveedores" />
      <SupplierList
        records={records}
        filters={filters}
        routes={supplierRoutes}
        canCreate={can('suppliers.create')}
        canEdit={can('suppliers.edit')}
        canToggle={can('suppliers.toggle')}
        onCreate={dialogs.openCreate}
        onView={dialogs.openView}
        onEdit={dialogs.openEdit}
        onToggle={dialogs.setToggleItem}
      />
      <EntityDialogs
        dialogs={dialogs}
        createTitle="Nuevo proveedor"
        editTitle="Editar proveedor"
        detailTitle={(record) => record.name}
        detailFields={(record) => [
          { label: 'Nombre', value: record.name },
          { label: 'NIT', value: record.nit },
          { label: 'Contacto', value: record.contact_person },
          { label: 'Teléfono', value: record.phone },
          { label: 'Correo', value: record.email },
          { label: 'Dirección', value: record.address },
          { label: 'Notas', value: record.notes },
          { label: 'Estado', value: record.active ? 'Activo' : 'Inactivo' }
        ]}
        renderForm={(record, close) => <SupplierForm record={record} onSuccess={close} onCancel={close} />}
      />
    </AppLayout>
  );
}
