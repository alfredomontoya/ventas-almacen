<?php

namespace App\Modules\Organization\Actions;

use App\Modules\Audit\Actions\LogAuditAction;
use App\Modules\Organization\Models\Position;
use Illuminate\Http\Request;

class TogglePositionActiveAction
{
    public function __construct(private readonly LogAuditAction $audit) {}

    public function handle(Position $position, Request $request): Position
    {
        $old = ['active' => $position->active];
        $position->update(['active' => ! $position->active]);
        $this->audit->handle('toggled', 'positions', $position, $old, ['active' => $position->active], $request);

        return $position;
    }
}
