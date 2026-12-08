<?php

namespace App\Modules\Catalog\Http\Controllers;

use App\Modules\Catalog\Http\Requests\VehicleTypeRequest;
use App\Modules\Catalog\Models\VehicleType;
use App\Modules\Catalog\Services\CatalogRecordService;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class VehicleTypeController extends CatalogController
{
    public function index(Request $request): Response
    {
        $this->authorize('viewAny', VehicleType::class);

        return Inertia::render('Catalog/VehicleTypes/Index', $this->pageData('vehicleTypes', $this->paginate($request), $request));
    }

    public function store(VehicleTypeRequest $request, CatalogRecordService $records): RedirectResponse
    {
        $records->create(VehicleType::class, $request->validated(), $this->module(), $request);

        return back()->with('success', 'Tipo de vehículo creado.');
    }

    public function update(VehicleTypeRequest $request, VehicleType $vehicleType, CatalogRecordService $records): RedirectResponse
    {
        $data = $request->validated();
        $records->update($vehicleType, $data, $this->module(), $request, array_keys($data));

        return back()->with('success', 'Tipo de vehículo actualizado.');
    }

    public function toggle(Request $request, VehicleType $vehicleType, CatalogRecordService $records): RedirectResponse
    {
        $this->authorize('toggle', $vehicleType);
        $records->toggle($vehicleType, $this->module(), $request);

        return back()->with('success', 'Estado de tipo de vehículo actualizado.');
    }

    /**
     * @return class-string<VehicleType>
     */
    protected function modelClass(): string
    {
        return VehicleType::class;
    }

    protected function module(): string
    {
        return 'vehicle_types';
    }

    protected function pluralKey(): string
    {
        return 'vehicle_types';
    }

    /**
     * @return array<string, mixed>
     */
    protected function serialize(Model $record): array
    {
        /** @var VehicleType $record */
        return [
            'id' => $record->id,
            'name' => $record->name,
            'description' => $record->description,
            'active' => $record->active,
        ];
    }
}
