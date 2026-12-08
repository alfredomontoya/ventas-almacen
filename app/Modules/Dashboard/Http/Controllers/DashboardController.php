<?php

namespace App\Modules\Dashboard\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Modules\Dashboard\Services\DashboardChartService;
use App\Modules\Dashboard\Services\DashboardMetricsService;
use Carbon\CarbonImmutable;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    private const MAX_DAYS = 92;

    public function __invoke(Request $request, DashboardMetricsService $metrics, DashboardChartService $charts): Response
    {
        [$from, $to] = $this->range($request);

        return Inertia::render('Dashboard/Index', [
            'cards' => $metrics->cards($from, $to),
            'charts' => $charts->charts($from, $to),
            'filters' => [
                'from' => $from->toDateString(),
                'to' => $to->toDateString(),
            ],
        ]);
    }

    /**
     * @return array{0: CarbonImmutable, 1: CarbonImmutable}
     */
    private function range(Request $request): array
    {
        $today = CarbonImmutable::today();
        $to = $this->parseDate($request->input('to'), $today);
        $from = $this->parseDate($request->input('from'), $to->subDays(29));

        if ($from->greaterThan($to)) {
            [$from, $to] = [$to, $from];
        }

        if ($from->diffInDays($to) > self::MAX_DAYS) {
            $from = $to->subDays(self::MAX_DAYS);
        }

        return [$from, $to];
    }

    private function parseDate(mixed $value, CarbonImmutable $fallback): CarbonImmutable
    {
        if (! is_string($value) || trim($value) === '') {
            return $fallback;
        }

        try {
            return CarbonImmutable::parse($value)->startOfDay();
        } catch (\Throwable) {
            return $fallback;
        }
    }
}
