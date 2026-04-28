<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use App\http\controllers\PageController;
use Inertia\Inertia;

Route::get('/' , [PageController::class, 'home'])->name('home');
Route::get('/about' , [PageController::class, 'about'])->name('about');
Route::get('/rooms' , [PageController::class, 'rooms'])->name('rooms');
Route::get('/gallery' , [PageController::class, 'gallery'])->name('gallery');
Route::get('/contact' , [PageController::class, 'contact'])->name('contact');

require __DIR__.'/auth.php';

// Admin Routes (Frontend Only for now)
Route::prefix('admin')->group(function () {
    Route::get('/dashboard', function () {
        return Inertia::render('admin/Dashboard');
    })->name('admin.dashboard');

    Route::get('/reservations', function () {
        return Inertia::render('admin/Reservations');
    })->name('admin.reservations');

    Route::get('/rooms', function () {
        return Inertia::render('admin/Rooms');
    })->name('admin.rooms');

    Route::get('/messages', function () {
        return Inertia::render('admin/Messages');
    })->name('admin.messages');

    Route::get('/settings', function () {
        return Inertia::render('admin/Settings');
    })->name('admin.settings');
});
