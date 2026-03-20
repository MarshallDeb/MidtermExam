<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\ProcurementRecord;

class ProcurementRecordSeeder extends Seeder
{
    public function run(): void
    {
        ProcurementRecord::factory()->count(200)->create();
    }
}