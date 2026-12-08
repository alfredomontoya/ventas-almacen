<?php

namespace App\Modules\Organization\Actions;

use App\Modules\Audit\Actions\LogAuditAction;
use App\Modules\Organization\Models\Area;
use Illuminate\Http\Request;

class ToggleAreaActiveAction
{
    public function __construct(private readonly LogAuditAction $audit) {}

    public function handle(Area $area, Request $request): Area
    {
        $old = ['active' => $area->active];
        $area->update(['active' => ! $area->active]);
        $this->audit->handle('toggled', 'areas', $area, $old, ['active' => $area->active], $request);

        return $area;
    }
}
