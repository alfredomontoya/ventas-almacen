<?php

namespace App\Modules\Settings\Http\Requests;

use App\Modules\Auth\Services\UserPreferenceService;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Validator;

class UpdateUserPreferencesRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'per_page' => ['required', 'integer', Rule::in(UserPreferenceService::PER_PAGE_OPTIONS)],
            'per_page_options' => ['required', 'array', 'min:2'],
            'per_page_options.*' => ['integer', 'distinct', Rule::in(UserPreferenceService::PER_PAGE_OPTIONS)],
            'table_density' => ['required', Rule::in(UserPreferenceService::TABLE_DENSITIES)],
            'default_warehouse_id' => ['nullable', 'integer', Rule::exists('warehouses', 'id')],
            'home_route' => ['required', Rule::in(array_keys(UserPreferenceService::HOME_ROUTES))],
            'remember_filters' => ['required', 'boolean'],
        ];
    }

    /**
     * @return list<callable>
     */
    public function after(): array
    {
        return [
            function (Validator $validator): void {
                $perPage = (int) $this->input('per_page');
                $options = array_map('intval', (array) $this->input('per_page_options', []));

                if ($options !== [] && ! in_array($perPage, $options, true)) {
                    $validator->errors()->add(
                        'per_page',
                        'El tamaño por defecto debe estar entre las opciones seleccionadas.'
                    );
                }

                $homeRoute = (string) $this->input('home_route');
                $permission = UserPreferenceService::HOME_ROUTES[$homeRoute] ?? null;
                $user = $this->user();

                if ($permission !== null && ($user === null || ! $user->can($permission))) {
                    $validator->errors()->add(
                        'home_route',
                        'No tienes permiso para usar esa página de inicio.'
                    );
                }
            },
        ];
    }
}
