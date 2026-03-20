<?php

namespace Database\Factories;

use App\Models\ProcurementRecord;
use Illuminate\Database\Eloquent\Factories\Factory;

class ProcurementRecordFactory extends Factory
{
    protected $model = ProcurementRecord::class;

    public function definition(): array
    {
        $date = $this->faker->dateTimeBetween('-11 months', 'now');
        $volume = $this->faker->numberBetween(1000, 5000);
        
        return [
            'month' => $date->format('F'),
            'procurement_date' => $date->format('Y-m-d'),
            'volume_kg' => $volume,
            'price_per_kg' => 23.00,
            'total_amount' => $volume * 23.00,
            'area_name' => $this->faker->randomElement(['Davao City', 'Digos', 'Panabo', 'Tagum']),
            'warehouse' => $this->faker->randomElement(['Warehouse A', 'Warehouse B', 'Main Hub']),
            'farmer_id' => $this->faker->numberBetween(100, 999),
        ];
    }
}