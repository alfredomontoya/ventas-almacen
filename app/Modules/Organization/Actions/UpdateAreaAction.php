<?php

namespace App\Modules\Organization\Actions;

use App\Modules\Audit\Actions\LogAuditAction;
use App\Modules\Organization\Models\Area;
use Illuminate\Http\Request;

class UpdateAreaAction
{
    public function __construct(private readonly LogAuditAction $audit) {}

    /**
     * @param  array{name:string,description:?string,active:bool}  $data
     */
    public function handle(Area $area, array $data, Request $request): Area
    {
        $old = $area->only(['name', 'description', 'active']);
        $area->update($data);
        $this->audit->handle('updated', 'areas', $area, $old, $area->only(['name', 'description', 'active']), $request);

        return $area;
    }
}
