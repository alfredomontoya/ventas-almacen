<?php

namespace App\Modules\Organization\Actions;

use App\Modules\Audit\Actions\LogAuditAction;
use App\Modules\Organization\Models\Area;
use Illuminate\Http\Request;

class CreateAreaAction
{
    public function __construct(private readonly LogAuditAction $audit) {}

    /**
     * @param  array{name:string,description:?string,active:bool}  $data
     */
    public function handle(array $data, Request $request): Area
    {
        $area = Area::query()->create($data);
        $this->audit->handle('created', 'areas', $area, null, $area->toArray(), $request);

        return $area;
    }
}
