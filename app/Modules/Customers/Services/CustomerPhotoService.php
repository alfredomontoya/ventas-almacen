<?php

namespace App\Modules\Customers\Services;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

class CustomerPhotoService
{
    public function store(UploadedFile $file): string
    {
        return $file->store('customers/photos', 'public');
    }

    public function delete(?string $path): void
    {
        if ($path !== null && Storage::disk('public')->exists($path)) {
            Storage::disk('public')->delete($path);
        }
    }

    public function url(?string $path): ?string
    {
        return $path === null ? null : Storage::disk('public')->url($path);
    }
}
