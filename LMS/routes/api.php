<?php

use App\Http\Controllers\Api\StudentGradesController;
use Illuminate\Support\Facades\Route;

Route::get('/students/{id}/grades', [StudentGradesController::class, 'show']);
