<?php

namespace App\Modules\Catalog\Services;

use App\Modules\Audit\Actions\LogAuditAction;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;

class CatalogRecordService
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
        $record = (new $modelClass)->newQuery()->create($data);
        $this->audit->handle('created', $module, $record, null, $record->toArray(), $request);

        return $record;
    }

    /**
     * @param  array<string, mixed>  $data
     * @param  list<string>  $fields
     */
    public function update(Model $record, array $data, string $module, Request $request, array $fields): Model
    {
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
