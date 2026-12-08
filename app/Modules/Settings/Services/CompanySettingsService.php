<?php

namespace App\Modules\Settings\Services;

use App\Modules\Audit\Actions\LogAuditAction;
use App\Modules\Settings\Models\CompanySettings;
use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;

class CompanySettingsService
{
    public function __construct(private readonly LogAuditAction $audit) {}

    public function get(): CompanySettings
    {
        /** @var CompanySettings $settings */
        $settings = CompanySettings::query()->firstOrCreate([], CompanySettings::defaults());

        return $settings;
    }

    /**
     * @param  array<string, mixed>  $data
     * @param  array<string, UploadedFile|null>  $files
     */
    public function update(array $data, array $files, Request $request): CompanySettings
    {
        return DB::transaction(function () use ($data, $files, $request): CompanySettings {
            $settings = $this->get();
            $oldValues = $settings->toSettingsArray();
            $oldPaths = $this->storeReplacedFiles($settings, $data, $files);

            $settings->update($data);

            foreach ($oldPaths as $column => $oldPath) {
                $this->deleteReplaced($oldPath, $settings->getAttribute($column));
            }

            $this->audit->handle('updated', 'settings', $settings, $oldValues, $settings->toSettingsArray(), $request);

            return $settings;
        });
    }

    public function url(?string $path): ?string
    {
        return $path === null ? null : Storage::disk('public')->url($path);
    }

    /**
     * @param  array<string, mixed>  $data
     * @param  array<string, UploadedFile|null>  $files
     * @return array<string, string|null>
     */
    private function storeReplacedFiles(CompanySettings $settings, array &$data, array $files): array
    {
        $oldPaths = [];

        foreach ($files as $column => $file) {
            if (! $file instanceof UploadedFile) {
                continue;
            }

            $oldPaths[$column] = $settings->getAttribute($column);
            $data[$column] = $file->store("settings/{$column}", 'public');
        }

        return $oldPaths;
    }

    private function deleteReplaced(?string $oldPath, ?string $newPath): void
    {
        if ($oldPath !== null && $oldPath !== $newPath && Storage::disk('public')->exists($oldPath)) {
            Storage::disk('public')->delete($oldPath);
        }
    }
}
