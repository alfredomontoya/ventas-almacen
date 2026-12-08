<?php

namespace App\Modules\Organization\Http\Controllers;

use App\Http\Controllers\Concerns\HandlesTableQuery;
use App\Http\Controllers\Controller;
use App\Modules\Organization\Actions\CreatePositionAction;
use App\Modules\Organization\Actions\TogglePositionActiveAction;
use App\Modules\Organization\Actions\UpdatePositionAction;
use App\Modules\Organization\Http\Requests\StorePositionRequest;
use App\Modules\Organization\Http\Requests\UpdatePositionRequest;
use App\Modules\Organization\Models\Area;
use App\Modules\Organization\Models\Position;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PositionController extends Controller
{
    use HandlesTableQuery;

    public function index(Request $request): Response
    {
        $this->authorize('viewAny', Position::class);

        return Inertia::render('Organization/Positions/Index', [
            'positions' => $this->applyTableSort(
                Position::query()->with('area'),
                $request,
                [
                    'name' => 'name',
                    'area' => 'area_id',
                    'active' => 'active',
                ]
            )->paginate($this->tablePerPage($request))->withQueryString()->through(fn (Position $position) => [
                'id' => $position->id,
                'name' => $position->name,
                'description' => $position->description,
                'active' => $position->active,
                'area_id' => $position->area_id,
                'area' => $position->area?->name,
            ]),
            'areas' => Area::query()->where('active', true)->orderBy('name')->get(['id', 'name']),
        ]);
    }

    public function store(StorePositionRequest $request, CreatePositionAction $action): RedirectResponse
    {
        $action->handle($request->validated(), $request);

        return back()->with('success', 'Puesto creado.');
    }

    public function update(UpdatePositionRequest $request, Position $position, UpdatePositionAction $action): RedirectResponse
    {
        $action->handle($position, $request->validated(), $request);

        return back()->with('success', 'Puesto actualizado.');
    }

    public function toggle(Request $request, Position $position, TogglePositionActiveAction $action): RedirectResponse
    {
        $this->authorize('toggle', $position);
        $action->handle($position, $request);

        return back()->with('success', 'Estado de puesto actualizado.');
    }
}
