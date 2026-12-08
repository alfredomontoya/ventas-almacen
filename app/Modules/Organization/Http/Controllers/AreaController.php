<?php

namespace App\Modules\Organization\Http\Controllers;

use App\Http\Controllers\Concerns\HandlesTableQuery;
use App\Http\Controllers\Controller;
use App\Modules\Organization\Actions\CreateAreaAction;
use App\Modules\Organization\Actions\ToggleAreaActiveAction;
use App\Modules\Organization\Actions\UpdateAreaAction;
use App\Modules\Organization\Http\Requests\StoreAreaRequest;
use App\Modules\Organization\Http\Requests\UpdateAreaRequest;
use App\Modules\Organization\Models\Area;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AreaController extends Controller
{
    use HandlesTableQuery;

    public function index(Request $request): Response
    {
        $this->authorize('viewAny', Area::class);

        return Inertia::render('Organization/Areas/Index', [
            'areas' => $this->applyTableSort(
                Area::query(),
                $request,
                [
                    'name' => 'name',
                    'description' => 'description',
                    'active' => 'active',
                ]
            )->paginate($this->tablePerPage($request))->withQueryString()->through(fn (Area $area) => [
                'id' => $area->id,
                'name' => $area->name,
                'description' => $area->description,
                'active' => $area->active,
            ]),
        ]);
    }

    public function store(StoreAreaRequest $request, CreateAreaAction $action): RedirectResponse
    {
        $action->handle($request->validated(), $request);

        return back()->with('success', 'Área creada.');
    }

    public function update(UpdateAreaRequest $request, Area $area, UpdateAreaAction $action): RedirectResponse
    {
        $action->handle($area, $request->validated(), $request);

        return back()->with('success', 'Área actualizada.');
    }

    public function toggle(Request $request, Area $area, ToggleAreaActiveAction $action): RedirectResponse
    {
        $this->authorize('toggle', $area);
        $action->handle($area, $request);

        return back()->with('success', 'Estado de área actualizado.');
    }
}
