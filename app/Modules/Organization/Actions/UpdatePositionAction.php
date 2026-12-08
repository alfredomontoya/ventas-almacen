<?php

namespace App\Modules\Organization\Actions;

use App\Modules\Audit\Actions\LogAuditAction;
use App\Modules\Organization\Models\Position;
use Illuminate\Http\Request;

class UpdatePositionAction
{
    public function __construct(private readonly LogAuditAction $audit) {}

    /**
     * @param  array{area_id:int,name:string,description:?string,active:bool}  $data
     */
    public function handle(Position $position, array $data, Request $request): Position
    {
        $old = $position->only(['area_id', 'name', 'description', 'active']);
        $position->update($data);
        $this->audit->handle('updated', 'positions', $position, $old, $position->only(['area_id', 'name', 'description', 'active']), $request);

        return $position;
    }
}
