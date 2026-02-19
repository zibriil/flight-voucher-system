<?php

namespace App\Services;

class SeatGeneratorService
{
    public function generate(string $aircraft): array
    {
        $layout = $this->getLayout($aircraft);

        $allSeats = [];

        foreach ($layout['rows'] as $row) {
            foreach ($layout['seats'] as $seat) {
                $allSeats[] = $row . $seat;
            }
        }

        shuffle($allSeats);

        return array_slice($allSeats, 0, 3);
    }

    private function getLayout(string $aircraft): array
    {
        return match ($aircraft) {
            'ATR' => [
                'rows' => range(1, 18),
                'seats' => ['A', 'C', 'D', 'F']
            ],
            'Airbus 320', 'Boeing 737 Max' => [
                'rows' => range(1, 32),
                'seats' => ['A', 'B', 'C', 'D', 'E', 'F']
            ],
        };
    }
}
