<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ProcurementRecordController;

// Change this: Point the home route directly to your Controller
Route::get('/', [ProcurementRecordController::class, 'index'])->name('home');

require __DIR__.'/settings.php';
