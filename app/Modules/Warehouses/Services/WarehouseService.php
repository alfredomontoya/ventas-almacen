<?php

namespace App\Modules\Warehouses\Services;

use App\Modules\Audit\Actions\LogAuditAction;
use App\Modules\Warehouses\Models\Warehouse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class WarehouseService
{
    public function __construct(private readonly LogAuditAction $audit) {}

    /**
     * @param  array<string, mixed>  $data
     */
    public function create(array $data, Request $request): Warehouse
    {
        return DB::transaction(fn (): Warehouse => $this->save(null, $data, $request));
    }

    /**
     * @param  array<string, mixed>  $data
     */
    public function update(Warehouse $warehouse, array $data, Request $request): Warehouse
    {
        return DB::transaction(fn (): Warehouse => $this->save($warehouse, $data, $request));
    }

    public function toggle(Warehouse $warehouse, Request $request): Warehouse
    {
        return DB::transaction(function () use ($request, $warehouse): Warehouse {
            $oldValues = ['active' => $warehouse->active];

            if ($warehouse->is_default && $warehouse->active) {
                $this->clearDefault($warehouse);
                $warehouse->is_default = false;
            }

            $warehouse->active = ! $warehouse->active;
            $warehouse->save();
            $this->audit->handle('toggled', 'warehouses', $warehouse, $oldValues, ['active' => $warehouse->active], $request);

            return $warehouse;
        });
    }

    /**
     * @param  array<string, mixed>  $data
     */
    private function save(?Warehouse $warehouse, array $data, Request $request): Warehouse
    {
        $data = $this->normalize($data);

        if (($data['is_default'] ?? false) === true) {
            $this->clearDefault($warehouse);
        }

        return $warehouse === null
            ? $this->createRecord($data, $request)
            : $this->updateRecord($warehouse, $data, $request);
    }

    /**
     * @param  array<string, mixed>  $data
     * @return array<string, mixed>
     */
    private function normalize(array $data): array
    {
        if (($data['active'] ?? true) === false) {
            $data['is_default'] = false;
        }

        if (array_key_exists('is_default', $data)) {
            $data['is_default'] = (bool) $data['is_default'];
        }

        return $data;
    }

    /**
     * @param  array<string, mixed>  $data
     */
    private function createRecord(array $data, Request $request): Warehouse
    {
        $warehouse = Warehouse::query()->create($data);
        $this->audit->handle('created', 'warehouses', $warehouse, null, $data, $request);

        return $warehouse;
    }

    /**
     * @param  array<string, mixed>  $data
     */
    private function updateRecord(Warehouse $warehouse, array $data, Request $request): Warehouse
    {
        $fields = array_keys($data);
        $oldValues = $warehouse->only($fields);
        $warehouse->update($data);
        $this->audit->handle('updated', 'warehouses', $warehouse, $oldValues, $warehouse->only($fields), $request);

        return $warehouse;
    }

    private function clearDefault(?Warehouse $warehouse): void
    {
        $query = Warehouse::query()->where('is_default', true);

        if ($warehouse !== null) {
            $query->whereKeyNot($warehouse->getKey());
        }

        $query->update(['is_default' => false]);
    }
}
