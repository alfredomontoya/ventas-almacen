<?php

namespace App\Modules\Organization\Actions;

use App\Modules\Audit\Actions\LogAuditAction;
use App\Modules\Organization\Models\Position;
use Illuminate\Http\Request;

class CreatePositionAction
{
    public function __construct(private readonly LogAuditAction $audit) {}

    /**
     * @param  array{area_id:int,name:string,description:?string,active:bool}  $data
     */
    public function handle(array $data, Request $request): Position
    {
        $position = Position::query()->create($data);
        $this->audit->handle('created', 'positions', $position, null, $position->toArray(), $request);

        return $position;
    }
}
