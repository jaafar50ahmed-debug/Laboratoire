<?php

namespace App\Http\Controllers;

use App\Models\User;

class UserController extends Controller
{
    // Liste chercheurs
    public function chercheurs()
    {
        $users = User::where('is_active', 1)->get();

        return response()->json($users);
    }

    // Détail chercheur
    public function show($id)
    {
        $user = User::findOrFail($id);
        return response()->json($user);
    }
}
