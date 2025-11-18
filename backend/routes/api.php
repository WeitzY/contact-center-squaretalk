<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\ContactController;
use App\Http\Controllers\Api\UserController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

// Public routes
Route::post('/login', [AuthController::class, 'login']);

// Protected routes
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', function (Request $request) {
        return $request->user();
    });
    
    // Logout route
    Route::post('/logout', [AuthController::class, 'logout']);
    
    // Contact routes
    Route::apiResource('contacts', ContactController::class);
    
    // User management route
    Route::get('/users/{id}', [UserController::class, 'show']);
});
