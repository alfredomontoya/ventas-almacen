<?php

namespace App\Modules\Auth\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Modules\Auth\Actions\ChangePasswordAction;
use App\Modules\Auth\Actions\UpdateProfileAction;
use App\Modules\Auth\Actions\UpdateThemeAction;
use App\Modules\Auth\Http\Requests\ChangePasswordRequest;
use App\Modules\Auth\Http\Requests\UpdateProfileRequest;
use App\Modules\Auth\Http\Requests\UpdateThemeRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ProfileController extends Controller
{
    public function show(Request $request): Response
    {
        $user = $request->user()->load(['employee.area', 'employee.position', 'roles']);

        return Inertia::render('Profile/Show', [
            'profile' => [
                'name' => $user->name,
                'username' => $user->username,
                'email' => $user->email,
                'theme' => $user->theme,
                'photo_path' => $user->photo_path,
                'employee' => $user->employee ? [
                    'code' => $user->employee->code,
                    'area' => $user->employee->area?->name,
                    'position' => $user->employee->position?->name,
                ] : null,
                'roles' => $user->getRoleNames()->values(),
            ],
        ]);
    }

    public function update(UpdateProfileRequest $request, UpdateProfileAction $action): RedirectResponse
    {
        $action->handle($request->user(), $request->validated(), $request);

        return back()->with('success', 'Perfil actualizado.');
    }

    public function password(ChangePasswordRequest $request, ChangePasswordAction $action): RedirectResponse
    {
        $action->handle($request->user(), $request->validated('password'), $request);

        return back()->with('success', 'Contraseña actualizada.');
    }

    public function theme(UpdateThemeRequest $request, UpdateThemeAction $action): RedirectResponse
    {
        $action->handle($request->user(), $request->validated('theme'), $request);

        return back();
    }
}
