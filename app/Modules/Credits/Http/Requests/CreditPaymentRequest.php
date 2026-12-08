<?php

namespace App\Modules\Credits\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class CreditPaymentRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('credits.pay') ?? false;
    }

    protected function prepareForValidation(): void
    {
        foreach (['reference', 'notes'] as $field) {
            if ($this->has($field) && is_string($this->input($field))) {
                $this->merge([$field => trim($this->input($field))]);
            }
        }
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'method' => ['required', Rule::in(['cash', 'qr'])],
            'amount' => ['required', 'numeric', 'min:0.01'],
            'reference' => [
                'nullable',
                'string',
                'max:120',
                Rule::requiredIf(fn (): bool => $this->input('method') === 'qr'),
            ],
            'notes' => ['nullable', 'string', 'max:1000'],
        ];
    }
}
