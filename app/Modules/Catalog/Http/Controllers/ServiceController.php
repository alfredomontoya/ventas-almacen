<?php

namespace App\Modules\Catalog\Http\Controllers;

use App\Modules\Catalog\Http\Requests\ServiceRequest;
use App\Modules\Catalog\Models\Service;
use App\Modules\Catalog\Services\CatalogRecordService;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ServiceController extends CatalogController
{
    public function index(Request $request): Response
    {
        $this->authorize('viewAny', Service::class);

        return Inertia::render('Catalog/Services/Index', $this->pageData(
            'services',
            $this->paginate(
                $request,
                ['name'],
                [
                    'name' => 'name',
                    'price' => 'price',
                    'duration' => 'duration_minutes',
                    'active' => 'active',
                ]
            ),
            $request
        ));
    }

    public function store(ServiceRequest $request, CatalogRecordService $records): RedirectResponse
    {
        $records->create(Service::class, $request->validated(), $this->module(), $request);

        return back()->with('success', 'Servicio creado.');
    }

    public function update(ServiceRequest $request, Service $service, CatalogRecordService $records): RedirectResponse
    {
        $data = $request->validated();
        $records->update($service, $data, $this->module(), $request, array_keys($data));

        return back()->with('success', 'Servicio actualizado.');
    }

    public function toggle(Request $request, Service $service, CatalogRecordService $records): RedirectResponse
    {
        $this->authorize('toggle', $service);
        $records->toggle($service, $this->module(), $request);

        return back()->with('success', 'Estado de servicio actualizado.');
    }

    /**
     * @return class-string<Service>
     */
    protected function modelClass(): string
    {
        return Service::class;
    }

    protected function module(): string
    {
        return 'services';
    }

    protected function pluralKey(): string
    {
        return 'services';
    }

    /**
     * @return array<string, mixed>
     */
    protected function serialize(Model $record): array
    {
        /** @var Service $record */
        return [
            'id' => $record->id,
            'name' => $record->name,
            'description' => $record->description,
            'price' => $record->price,
            'duration_minutes' => $record->duration_minutes,
            'active' => $record->active,
            'featured' => $record->featured,
        ];
    }
}
