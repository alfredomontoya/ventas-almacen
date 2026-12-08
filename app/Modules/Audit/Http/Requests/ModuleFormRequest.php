<?php

namespace App\Modules\Audit\Http\Requests;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Unique;

abstract class ModuleFormRequest extends FormRequest
{
    public function authorize(): bool
    {
        $record = $this->record();

        return $this->user()?->can($record === null ? 'create' : 'update', $record ?? $this->modelClass()) ?? false;
    }

    protected function prepareForValidation(): void
    {
        if ($this->has('name')) {
            $this->merge(['name' => trim((string) $this->input('name'))]);
        }

        if ($this->has('active')) {
            $this->merge(['active' => filter_var($this->input('active'), FILTER_VALIDATE_BOOLEAN)]);
        }
    }

    /**
     * @return class-string<Model>
     */
    abstract protected function modelClass(): string;

    protected function record(): ?Model
    {
        $route = $this->route();
        if ($route === null) {
            return null;
        }

        $parameters = $route->parameters();
        $firstParameter = reset($parameters);

        return $firstParameter instanceof Model ? $firstParameter : null;
    }

    protected function unique(string $table, ?Model $record, string $column = 'name'): Unique
    {
        $rule = Rule::unique($table, $column);

        return $record === null ? $rule : $rule->ignore($record->getKey());
    }
}
