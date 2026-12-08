<?php

namespace Tests\Unit;

use App\Modules\Credits\Services\CreditCalculator;
use InvalidArgumentException;
use PHPUnit\Framework\TestCase;

class CreditCalculatorTest extends TestCase
{
    public function test_builds_a_french_amortization_schedule_with_rounding_on_last_installment(): void
    {
        $result = (new CreditCalculator)->build(1000, 3, 6, '2026-01-15', 'monthly');

        $this->assertSame('184.60', $result['installment_amount']);
        $this->assertSame('107.58', $result['interest_total']);
        $this->assertSame('1107.58', $result['total_amount']);
        $this->assertCount(6, $result['installments']);
        $this->assertSame('2026-02-15', $result['installments'][1]['due_date']);
        $this->assertSame('184.58', $result['installments'][5]['total_amount']);
        $principal = array_sum(array_map(fn (array $row): float => (float) $row['principal_amount'], $result['installments']));
        $this->assertSame('1000.00', number_format($principal, 2, '.', ''));
    }

    public function test_zero_interest_divides_principal_evenly(): void
    {
        $result = (new CreditCalculator)->build(1200, 0, 12, '2026-01-31', 'monthly');

        $this->assertSame('100.00', $result['installment_amount']);
        $this->assertSame('0.00', $result['interest_total']);
        $this->assertSame('2026-02-28', $result['installments'][1]['due_date']);
    }

    public function test_biweekly_frequency_uses_fourteen_day_periods(): void
    {
        $result = (new CreditCalculator)->build(1200, 0, 4, '2026-01-01', 'biweekly');

        $this->assertSame('300.00', $result['installment_amount']);
        $this->assertSame('2026-01-15', $result['installments'][1]['due_date']);
        $this->assertSame('2026-02-12', $result['installments'][3]['due_date']);
    }

    public function test_rejects_invalid_input(): void
    {
        $this->expectException(InvalidArgumentException::class);

        (new CreditCalculator)->build(0, 3, 6, '2026-01-15', 'monthly');
    }
}
