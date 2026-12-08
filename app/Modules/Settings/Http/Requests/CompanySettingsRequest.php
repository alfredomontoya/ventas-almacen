<?php

namespace App\Modules\Settings\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class CompanySettingsRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('settings.edit') ?? false;
    }

    protected function prepareForValidation(): void
    {
        $fields = ['company_name', 'nit', 'address', 'phone', 'email', 'website', 'mission', 'vision', 'qr_reference', 'receipt_footer'];

        foreach ($fields as $field) {
            if ($this->has($field) && is_string($this->input($field))) {
                $this->merge([$field => trim($this->input($field))]);
            }
        }

        $links = $this->input('social_links');

        if (is_array($links)) {
            $this->merge([
                'social_links' => array_map(
                    fn (mixed $value): mixed => is_string($value) ? trim($value) : $value,
                    $links
                ),
            ]);
        }
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'company_name' => ['required', 'string', 'max:120'],
            'nit' => ['nullable', 'string', 'max:40'],
            'address' => ['nullable', 'string', 'max:255'],
            'phone' => ['nullable', 'string', 'max:30'],
            'email' => ['nullable', 'email', 'max:120'],
            'website' => ['nullable', 'url', 'max:160'],
            'mission' => ['nullable', 'string', 'max:1000'],
            'vision' => ['nullable', 'string', 'max:1000'],
            'social_links' => ['nullable', 'array'],
            'social_links.facebook' => ['nullable', 'url', 'max:200'],
            'social_links.instagram' => ['nullable', 'url', 'max:200'],
            'social_links.whatsapp' => ['nullable', 'url', 'max:200'],
            'qr_reference' => ['nullable', 'string', 'max:120'],
            'receipt_footer' => ['nullable', 'string', 'max:255'],
            'interest_rate' => ['required', 'numeric', 'min:0', 'max:100'],
            'credit_frequency' => ['required', Rule::in(['monthly', 'biweekly'])],
            'qr_image' => ['nullable', 'file', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
            'logo_image' => ['nullable', 'file', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
            'hero_image' => ['nullable', 'file', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
        ];
    }
}
