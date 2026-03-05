<?php

// ============================================================
// app/Http/Controllers/AuthController.php
// ============================================================

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Role;
use App\Models\Activity;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;

class AuthController extends Controller
{
    public function register(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'first_name' => 'required|string|max:100',
            'last_name' => 'required|string|max:100',
            'email' => 'required|string|email|max:150|unique:users',
            'password' => 'required|string|min:8|confirmed',
            'phone' => 'nullable|string|max:20',
            'grade' => 'nullable|string|max:50',
            'image' => 'nullable|image|max:5120',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        // Préparer les données utilisateur
        $userData = [
            'first_name' => $request->first_name,
            'last_name' => $request->last_name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'phone' => $request->phone,
            'grade' => $request->grade,
            'is_active' => false, // En attente de validation admin
        ];

        // Gérer l'upload de l'image si présente
        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('avatars', 'public');
            $userData['image'] = $path;
        }

        // Créer l'utilisateur une seule fois
        $user = User::create($userData);

        // Assigner le rôle "member" par défaut si existant
        $memberRole = Role::where('name', 'member')->first();
        if ($memberRole) {
            $user->roles()->attach($memberRole->id);
        }

        // Journaliser l'activité
        Activity::log($user->id, 'registration', 'Nouvelle inscription en attente de validation');

        return response()->json([
            'message' => "Inscription réussie. En attente de validation par l'administrateur.",
            'user' => $user->load('roles')
        ], 201);
    }

    public function login(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'email' => 'required|email',
            'password' => 'required',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $user = User::where('email', $request->email)->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            return response()->json(['message' => 'Identifiants invalides'], 401);
        }

        if (!$user->is_active) {
            return response()->json(['message' => 'Votre compte est en attente de validation'], 403);
        }

        $token = $user->createToken('auth_token')->plainTextToken;

        Activity::log($user->id, 'login', 'Connexion depuis IP ' . $request->ip());

        return response()->json([
            'user' => $user->load('roles'),
            'token' => $token,
            'token_type' => 'Bearer'
        ]);
    }

    public function logout(Request $request)
    {
        $user = $request->user();

        Activity::log($user->id, 'logout', 'Déconnexion');

        $request->user()->currentAccessToken()->delete();

        return response()->json(['message' => 'Déconnexion réussie']);
    }

    public function user(Request $request)
    {
        return response()->json($request->user()->load('roles', 'groups'));
    }
}