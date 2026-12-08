<?php

namespace App\Modules\Customers\Http\Requests;

use App\Modules\Audit\Http\Requests\ModuleFormRequest;
use App\Modules\Customers\Models\Customer;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Query\Builder;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Unique;

class CustomerRequest extends ModuleFormRequest
{
    /**
     * @return class-string<Customer>
     */
    protected function modelClass(): string
    {
        return Customer::class;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        $record = $this->record();

        return [
            'document_type' => ['required', Rule::in(['CI', 'NIT', 'PASSPORT', 'RUC'])],
            'document_number' => ['nullable', 'string', 'max:40', $this->documentRule($record)],
            'nit' => ['nullable', 'string', 'max:40', $this->unique('customers', $record, 'nit')],
            'name' => ['required', 'string', 'max:180'],
            'business_name' => ['nullable', 'string', 'max:180'],
            'address' => ['nullable', 'string', 'max:1000'],
            'phone' => ['nullable', 'string', 'max:30'],
            'email' => ['nullable', 'email', 'max:120'],
            'notes' => ['nullable', 'string', 'max:1000'],
            'photo' => ['nullable', 'file', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
            'active' => ['boolean'],
        ];
    }

    private function documentRule(?Model $record): Unique
    {
        $rule = Rule::unique('customers', 'document_number')
            ->where(fn (Builder $query): Builder => $query->where('document_type', $this->input('document_type')));

        return $record === null ? $rule : $rule->ignore($record->getKey());
    }
}
