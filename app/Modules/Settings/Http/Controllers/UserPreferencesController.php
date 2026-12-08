<?php

namespace App\Modules\Settings\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Modules\Auth\Models\User;
use App\Modules\Auth\Services\UserPreferenceService;
use App\Modules\Settings\Http\Requests\UpdateUserPreferencesRequest;
use App\Modules\Warehouses\Models\Warehouse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class UserPreferencesController extends Controller
{
    public function __construct(private readonly UserPreferenceService $preferences) {}

    public function edit(Request $request): Response
    {
        /** @var User $user */
        $user = $request->user();

        return Inertia::render('Settings/Preferences', [
            'preferences' => $this->preferences->forUser($user),
            'defaults' => $this->preferences->defaults(),
            'warehouses' => Warehouse::query()
                ->where('active', true)
                ->orderBy('name')
                ->get(['id', 'name'])
                ->map(fn (Warehouse $warehouse): array => [
                    'id' => $warehouse->id,
                    'name' => $warehouse->name,
                ])
                ->all(),
            'homeOptions' => $this->preferences->homeOptions($user),
        ]);
    }

    public function update(UpdateUserPreferencesRequest $request): RedirectResponse
    {
        /** @var User $user */
        $user = $request->user();
        $this->preferences->update($user, $request->validated());

        return back()->with('success', 'Preferencias actualizadas.');
    }

    public function reset(Request $request): RedirectResponse
    {
        /** @var User $user */
        $user = $request->user();
        $this->preferences->reset($user);

        return back()->with('success', 'Preferencias restablecidas.');
    }
}
