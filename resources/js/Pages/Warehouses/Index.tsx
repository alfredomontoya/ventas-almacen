import { Head } from '@inertiajs/react';
import type { Filters } from '@/Components/Catalog/types';
import AppLayout from '@/Components/Layouts/AppLayout';
import { EntityDialogs } from '@/Components/Phase4/EntityDialogs';
import type { WarehouseRecord } from '@/Components/Phase4/types';
import { useEntityDialogs } from '@/Components/Phase4/useEntityDialogs';
import { useCan } from '@/Lib/can';
import warehouseRoutes from '@/routes/warehouses';
import type { Paginated } from '@/Types/app';
import { WarehouseForm } from './WarehouseForm';
import { WarehouseList } from './WarehouseList';

type Props = {
  warehouses: Paginated<WarehouseRecord>;
  filters: Filters;
};

export default function WarehousesIndex({ warehouses: records, filters }: Props) {
  const can = useCan();
  const dialogs = useEntityDialogs<WarehouseRecord>(warehouseRoutes.toggle);

  return (
    <AppLayout title="Almacenes">
      <Head title="Almacenes" />
      <WarehouseList
        records={records}
        filters={filters}
        routes={warehouseRoutes}
        canCreate={can('warehouses.create')}
        canEdit={can('warehouses.edit')}
        canToggle={can('warehouses.toggle')}
        onCreate={dialogs.openCreate}
        onView={dialogs.openView}
        onEdit={dialogs.openEdit}
        onToggle={dialogs.setToggleItem}
      />
      <EntityDialogs
        dialogs={dialogs}
        createTitle="Nuevo almacén"
        editTitle="Editar almacén"
        detailTitle={(record) => record.name}
        detailFields={(record) => [
          { label: 'Nombre', value: record.name },
          { label: 'Código', value: record.code },
          { label: 'Dirección', value: record.address },
          { label: 'Predeterminado', value: record.is_default ? 'Sí' : 'No' },
          { label: 'Estado', value: record.active ? 'Activo' : 'Inactivo' }
        ]}
        renderForm={(record, close) => <WarehouseForm record={record} onSuccess={close} onCancel={close} />}
      />
    </AppLayout>
  );
}
