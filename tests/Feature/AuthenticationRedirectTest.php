<?php

namespace Tests\Feature;

use Tests\TestCase;

class AuthenticationRedirectTest extends TestCase
{
    public function test_guests_are_redirected_to_login_from_the_dashboard(): void
    {
        $this->get(route('dashboard'))->assertRedirect(route('login'));
    }
}
