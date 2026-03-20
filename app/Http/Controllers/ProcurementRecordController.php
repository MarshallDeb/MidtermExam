<?php

namespace App\Http\Controllers;

use App\Models\ProcurementRecord;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProcurementRecordController extends Controller
{
    /**
     * Display a listing of the resource.
     */
  public function index()
{
    $data = ProcurementRecord::all();
    
    return Inertia::render('Welcome', [
        'procurements' => $data // This name MUST match the prop in Welcome.tsx
    ]);
}
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(ProcurementRecord $procurementRecord)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(ProcurementRecord $procurementRecord)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, ProcurementRecord $procurementRecord)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(ProcurementRecord $procurementRecord)
    {
        //
    }
}
