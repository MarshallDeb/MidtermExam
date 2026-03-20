<?php

// database/migrations/xxxx_xx_xx_xxxxxx_create_procurement_records_table.php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // CRITICAL: This string must match your error exactly
        Schema::create('procurement_records', function (Blueprint $table) {
            $table->id();
            $table->string('month');
            $table->date('procurement_date');
            $table->decimal('volume_kg', 12, 2);
            $table->decimal('total_amount', 15, 2);
            $table->decimal('price_per_kg', 8, 2);
            $table->string('area_name');
            $table->string('warehouse');
            $table->unsignedBigInteger('farmer_id'); 
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('procurement_records');
    }
};