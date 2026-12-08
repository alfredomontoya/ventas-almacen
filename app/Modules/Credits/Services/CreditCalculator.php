<?php

namespace App\Modules\Credits\Services;

use Carbon\CarbonImmutable;
use InvalidArgumentException;

class CreditCalculator
{
    /**
     * @return array{
     *     installments: list<array{number:int,due_date:string,principal_amount:string,interest_amount:string,total_amount:string}>,
     *     installment_amount:string,
     *     interest_total:string,
     *     total_amount:string
     * }
     */
    public function build(
        float $principal,
        float $interestRate,
        int $installments,
        string $firstDueDate,
        string $frequency,
    ): array {
        if ($principal <= 0 || $installments < 1) {
            throw new InvalidArgumentException('El capital y el número de cuotas deben ser mayores a cero.');
        }

        $periodsPerMonth = $this->periodsPerMonth($frequency);
        $periodRate = ($interestRate / 100) / $periodsPerMonth;
        $principalCents = $this->cents($principal);
        $paymentCents = $this->paymentCents($principalCents, $periodRate, $installments);
        $balance = $principalCents;
        $rows = [];

        for ($number = 1; $number <= $installments; $number++) {
            $interest = (int) round($balance * $periodRate);
            $principalPart = $number === $installments ? $balance : min($balance, $paymentCents - $interest);
            $total = $principalPart + $interest;
            $balance -= $principalPart;
            $rows[] = [
                'number' => $number,
                'due_date' => $this->dueDate($firstDueDate, $number, $periodsPerMonth),
                'principal_amount' => $this->money($principalPart),
                'interest_amount' => $this->money($interest),
                'total_amount' => $this->money($total),
            ];
        }

        return [
            'installments' => $rows,
            'installment_amount' => $rows[0]['total_amount'],
            'interest_total' => $this->money(array_sum(array_map(
                fn (array $row): int => $this->cents((float) $row['interest_amount']),
                $rows
            ))),
            'total_amount' => $this->money(array_sum(array_map(
                fn (array $row): int => $this->cents((float) $row['total_amount']),
                $rows
            ))),
        ];
    }

    private function periodsPerMonth(string $frequency): int
    {
        if (! in_array($frequency, ['monthly', 'biweekly'], true)) {
            throw new InvalidArgumentException('Frecuencia de crédito inválida.');
        }

        return $frequency === 'biweekly' ? 2 : 1;
    }

    private function paymentCents(int $principalCents, float $rate, int $installments): int
    {
        if ($rate <= 0) {
            return (int) round($principalCents / $installments);
        }

        $factor = ($rate * (1 + $rate) ** $installments) / ((1 + $rate) ** $installments - 1);

        return (int) round($principalCents * $factor);
    }

    private function dueDate(string $firstDueDate, int $number, int $periodsPerMonth): string
    {
        $date = CarbonImmutable::parse($firstDueDate);

        if ($periodsPerMonth === 2) {
            return $date->addDays(14 * ($number - 1))->toDateString();
        }

        return $date->addMonthsNoOverflow($number - 1)->toDateString();
    }

    private function cents(float $amount): int
    {
        return (int) round($amount * 100);
    }

    private function money(int $cents): string
    {
        return number_format($cents / 100, 2, '.', '');
    }
}
