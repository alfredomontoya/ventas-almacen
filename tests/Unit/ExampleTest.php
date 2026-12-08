<?php

namespace Tests\Unit;

use App\Modules\Auth\Services\PermissionCatalog;
use PHPUnit\Framework\TestCase;

class ExampleTest extends TestCase
{
    public function test_permission_catalog_returns_unique_qualified_permissions(): void
    {
        $expected = 0;

        foreach (PermissionCatalog::modules() as $actions) {
            $expected += count($actions);
        }

        $permissions = PermissionCatalog::all();

        $this->assertCount($expected, $permissions);
        $this->assertCount($expected, array_unique($permissions));
        $this->assertContains('users.create', $permissions);
    }
}
