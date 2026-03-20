<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ProcurementRecord extends Model
{
    use HasFactory;

    // Use this if your table name is NOT the plural of the model (e.g., procurement_records)
    protected $table = 'procurement_records';

    protected $fillable = [
        'month',
        'procurement_date',
        'volume_kg',
        'total_amount',
        'price_per_kg',
        'area_name',
        'warehouse',
        'farmer_id'
    ];
}