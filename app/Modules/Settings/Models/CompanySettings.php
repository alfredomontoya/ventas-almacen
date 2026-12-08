<?php

namespace App\Modules\Settings\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;

#[Fillable([
    'company_name',
    'nit',
    'address',
    'phone',
    'logo_path',
    'hero_image_path',
    'email',
    'website',
    'mission',
    'vision',
    'social_links',
    'qr_image_path',
    'qr_reference',
    'receipt_footer',
    'interest_rate',
    'credit_frequency',
])]
class CompanySettings extends Model
{
    protected function casts(): array
    {
        return [
            'interest_rate' => 'decimal:2',
            'social_links' => 'array',
        ];
    }

    /**
     * @return array<string, string|null>
     */
    public static function defaults(): array
    {
        return [
            'company_name' => 'Ventas Almacén',
            'nit' => null,
            'address' => null,
            'phone' => null,
            'logo_path' => null,
            'hero_image_path' => null,
            'email' => null,
            'website' => null,
            'mission' => null,
            'vision' => null,
            'social_links' => null,
            'qr_image_path' => null,
            'qr_reference' => null,
            'receipt_footer' => 'Gracias por su compra.',
            'interest_rate' => '3.00',
            'credit_frequency' => 'monthly',
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public function toSettingsArray(): array
    {
        return [
            'company_name' => $this->company_name,
            'nit' => $this->nit,
            'address' => $this->address,
            'phone' => $this->phone,
            'logo_path' => $this->logo_path,
            'hero_image_path' => $this->hero_image_path,
            'email' => $this->email,
            'website' => $this->website,
            'mission' => $this->mission,
            'vision' => $this->vision,
            'social_links' => $this->social_links,
            'qr_image_path' => $this->qr_image_path,
            'qr_reference' => $this->qr_reference,
            'receipt_footer' => $this->receipt_footer,
            'interest_rate' => (string) $this->interest_rate,
            'credit_frequency' => $this->credit_frequency,
        ];
    }
}
