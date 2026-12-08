<?php

namespace App\Modules\Settings\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Modules\Settings\Http\Requests\CompanySettingsRequest;
use App\Modules\Settings\Models\CompanySettings;
use App\Modules\Settings\Services\CompanySettingsService;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class CompanySettingsController extends Controller
{
    public function __construct(private readonly CompanySettingsService $service) {}

    public function edit(): Response
    {
        $this->authorize('view', CompanySettings::class);
        $settings = $this->service->get();

        return Inertia::render('Settings/Company', [
            'settings' => $settings->toSettingsArray() + [
                'qr_image_url' => $this->service->url($settings->qr_image_path),
                'logo_url' => $this->service->url($settings->logo_path),
                'hero_image_url' => $this->service->url($settings->hero_image_path),
            ],
        ]);
    }

    public function update(CompanySettingsRequest $request): RedirectResponse
    {
        $this->authorize('update', CompanySettings::class);
        $data = $request->validated();
        unset($data['qr_image'], $data['logo_image'], $data['hero_image']);
        $this->service->update($data, [
            'qr_image_path' => $request->file('qr_image'),
            'logo_path' => $request->file('logo_image'),
            'hero_image_path' => $request->file('hero_image'),
        ], $request);

        return back()->with('success', 'Configuración actualizada.');
    }
}
