<?php

namespace App\Http\Middleware;

use App\Modules\Auth\Services\UserPreferenceService;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Symfony\Component\HttpFoundation\Response;

class RememberTableFilters
{
    /**
     * @param  Closure(Request): Response  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();
        $routeName = $request->route()?->getName();

        if (! $request->isMethod('GET') || $user === null || ! is_string($routeName)) {
            return $next($request);
        }

        if (! str_ends_with($routeName, '.index')) {
            return $next($request);
        }

        $module = Str::beforeLast($routeName, '.');
        $preferences = app(UserPreferenceService::class);

        if (! in_array($module, UserPreferenceService::FILTER_MODULES, true)) {
            return $next($request);
        }

        if (! $preferences->forUser($user)['remember_filters']) {
            return $next($request);
        }

        if ($request->hasAny(['q', 'active', 'category_id'])) {
            $preferences->rememberFilters($user, $module, $request->only(['q', 'active', 'category_id']));

            return $next($request);
        }

        $remembered = $preferences->filtersFor($user, $module);

        if ($remembered !== []) {
            $request->merge($remembered);
        }

        return $next($request);
    }
}
