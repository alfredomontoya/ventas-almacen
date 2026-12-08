<?php

namespace App\Modules\Audit\Services;

use App\Modules\Audit\Actions\LogAuditAction;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;

class AuditedRecordService
{
    public function __construct(private readonly LogAuditAction $audit) {}

    /**
     * @template T of Model
     *
     * @param  class-string<T>  $modelClass
     * @param  array<string, mixed>  $data
     * @return T
     */
    public function create(string $modelClass, array $data, string $module, Request $request): Model
    {
        $record = $modelClass::query()->create($data);
        $this->audit->handle('created', $module, $record, null, $data, $request);

        return $record;
    }

    /**
     * @param  array<string, mixed>  $data
     * @param  list<string>|null  $fields
     */
    public function update(Model $record, array $data, string $module, Request $request, ?array $fields = null): Model
    {
        $fields ??= array_keys($data);
        $oldValues = $record->only($fields);
        $record->update($data);
        $this->audit->handle('updated', $module, $record, $oldValues, $record->only($fields), $request);

        return $record;
    }

    public function toggle(Model $record, string $module, Request $request): Model
    {
        $oldValues = ['active' => $record->getAttribute('active')];
        $record->setAttribute('active', ! $record->getAttribute('active'));
        $record->save();
        $this->audit->handle('toggled', $module, $record, $oldValues, ['active' => $record->getAttribute('active')], $request);

        return $record;
    }
}
