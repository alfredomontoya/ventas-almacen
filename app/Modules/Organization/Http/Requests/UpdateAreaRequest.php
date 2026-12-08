<?php

namespace App\Modules\Organization\Http\Requests;

use App\Modules\Organization\Models\Area;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateAreaRequest extends FormRequest
{
    public function authorize(): bool
    {
        /** @var Area $area */
        $area = $this->route('area');

        return $this->user()?->can('update', $area) ?? false;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        /** @var Area $area */
        $area = $this->route('area');

        return [
            'name' => ['required', 'string', 'max:100', Rule::unique('areas', 'name')->ignore($area->id)],
            'description' => ['nullable', 'string', 'max:1000'],
            'active' => ['boolean'],
        ];
    }
}
