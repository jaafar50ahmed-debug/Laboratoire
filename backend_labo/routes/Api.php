<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\ProjectController;
use App\Http\Controllers\ArticleController;
use App\Http\Controllers\ContactController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\EquipementController;

// ============================================================
// Routes publiques (aucune authentification requise)
// ============================================================

Route::get('/researchers', [UserController::class, 'chercheurs']);
Route::get('/researchers/{id}', [UserController::class, 'show']);
Route::get('/chercheurs', [UserController::class, 'chercheurs']);

Route::post('/contact', [ContactController::class, 'store']);
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::get('/projects', [ProjectController::class, 'index']);
Route::get('/projects/{id}', [ProjectController::class, 'show']);

Route::get('/articles', [ArticleController::class, 'index']);
Route::get('/articles/{id}', [ArticleController::class, 'show']);

// ✅ Route publique équipements — EN DEHORS de auth:sanctum
Route::get('/equipements', [EquipementController::class, 'index']);

// ============================================================
// Routes protégées (auth:sanctum requis)
// ============================================================

Route::middleware('auth:sanctum')->group(function () {

    // Auth
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/user', [AuthController::class, 'user']);

    // Articles personnels
    Route::get('/my-articles', [ArticleController::class, 'myArticles']);
    Route::post('/articles', [ArticleController::class, 'store']);
    Route::put('/articles/{id}', [ArticleController::class, 'update']);
    Route::post('/articles/{id}/publish', [ArticleController::class, 'publish']);
    Route::delete('/articles/{id}', [ArticleController::class, 'destroy']);

    // ========================================================
    // Routes Admin uniquement
    // ========================================================
    Route::middleware('admin')->prefix('admin')->group(function () {

        // Contacts
        Route::get('/contacts', [ContactController::class, 'index']);
        Route::get('/contacts/{id}', [ContactController::class, 'show']);
        Route::post('/contacts/{id}/traite', [ContactController::class, 'marquerTraite']);
        Route::delete('/contacts/{id}', [ContactController::class, 'destroy']);
        Route::get('/contacts-stats', [ContactController::class, 'stats']);

        // Groupes
        Route::post('/groups', [AdminController::class, 'storeGroup']);
        Route::put('/groups/{id}', [AdminController::class, 'updateGroup']);
        Route::delete('/groups/{id}', [AdminController::class, 'deleteGroup']);

        // Utilisateurs
        Route::get('/users/pending', [AdminController::class, 'pendingUsers']);
        Route::get('/users', [AdminController::class, 'allUsers']);
        Route::post('/users/{id}/approve', [AdminController::class, 'approveUser']);
        Route::post('/users/{id}/reject', [AdminController::class, 'rejectUser']);
        Route::post('/users/{id}/assign-role', [AdminController::class, 'assignRole']);

        // Projets
        Route::post('/projects', [ProjectController::class, 'store']);
        Route::put('/projects/{id}', [ProjectController::class, 'update']);
        Route::delete('/projects/{id}', [ProjectController::class, 'destroy']);
        Route::post('/projects/{id}/assign-user', [ProjectController::class, 'assignUser']);

        // ✅ Équipements admin (CRUD protégé)
        Route::get('/equipements', [EquipementController::class, 'index']);
        Route::post('/equipements', [EquipementController::class, 'store']);
        Route::post('/equipements/{equipement}', [EquipementController::class, 'update']); // POST + _method=PUT
        Route::delete('/equipements/{equipement}', [EquipementController::class, 'destroy']);
        Route::delete('/equipements/{equipement}/image', [EquipementController::class, 'deleteImage']);

        // Statistiques
        Route::get('/stats', [AdminController::class, 'stats']);
    });
});