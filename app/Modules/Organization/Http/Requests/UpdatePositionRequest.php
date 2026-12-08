<?php

namespace App\Modules\Organization\Http\Requests;

use App\Modules\Organization\Models\Position;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdatePositionRequest extends FormRequest
{
    public function authorize(): bool
    {
        /** @var Position $position */
        $position = $this->route('position');

        return $this->user()?->can('update', $position) ?? false;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        /** @var Position $position */
        $position = $this->route('position');

        return [
            'area_id' => ['required', 'integer', Rule::exists('areas', 'id')],
            'name' => ['required', 'string', 'max:100', Rule::unique('positions', 'name')->where('area_id', $this->integer('area_id'))->ignore($position->id)],
            'description' => ['nullable', 'string', 'max:1000'],
            'active' => ['boolean'],
        ];
    }
}
