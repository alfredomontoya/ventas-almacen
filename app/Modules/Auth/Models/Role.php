<?php

namespace App\Modules\Auth\Models;

use Spatie\Permission\Models\Role as SpatieRole;

class Role extends SpatieRole
{
    protected $guard_name = 'web';

    /**
     * @return array<int, string>
     */
    public function permissionNames(): array
    {
        return $this->permissions()->pluck('name')->sort()->values()->all();
    }
}
