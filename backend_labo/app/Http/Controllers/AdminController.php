<?php
namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Role;
use App\Models\Activity;
use App\Models\Contact;
use App\Models\Group;
use Illuminate\Http\Request;

class AdminController extends Controller
{
    // Lister les utilisateurs en attente
    public function pendingUsers()
    {
        $users = User::where('is_active', false)
                     ->with('roles')
                     ->latest()
                     ->get();

        return response()->json($users);
    }

    // Approuver un utilisateur
    public function approveUser($id)
    {
        $user = User::findOrFail($id);
        $user->is_active = true;
        $user->save();

        Activity::log($user->id, 'account_approved', 'Compte approuvé par administrateur');

        return response()->json([
            'message' => 'Utilisateur approuvé avec succès',
            'user' => $user
        ]);
    }

    // Rejeter un utilisateur
    public function rejectUser($id)
    {
        $user = User::findOrFail($id);
        
        Activity::log($user->id, 'account_rejected', 'Compte rejeté par administrateur');
        
        $user->delete();

        return response()->json(['message' => 'Utilisateur rejeté et supprimé']);
    }

    // Tous les utilisateurs
    public function allUsers()
    {
        $users = User::with('roles', 'groups')->get();
        return response()->json($users);
    }

    // Assigner un rôle
    public function assignRole(Request $request, $userId)
    {
        $user = User::findOrFail($userId);
        $role = Role::findOrFail($request->role_id);

        $user->roles()->syncWithoutDetaching([$role->id]);

        Activity::log($user->id, 'role_assigned', "Rôle {$role->name} assigné");

        return response()->json([
            'message' => 'Rôle assigné avec succès',
            'user' => $user->load('roles')
        ]);
    }

    // Statistiques
    public function stats()
    {
        return response()->json([
            'total_users'        => User::count(),
            'active_users'       => User::where('is_active', true)->count(),
            'pending_users'      => User::where('is_active', false)->count(),
            'total_projects'     => \App\Models\Project::count(),
            'active_projects'    => \App\Models\Project::where('status', 'active')->count(),
            'total_articles'     => \App\Models\Article::count(),
            'published_articles' => \App\Models\Article::whereNotNull('published_at')->count(),
            'total_contacts'     => Contact::count(),
            'nouveau_contacts'   => Contact::where(function ($q) {
                $q->whereNull('status')->orWhere('status', '!=', 'traite');
            })->count(),
        ]);
    }

    // ────────────────────────────────────────────────────────
    // Gestion des groupes
    // ────────────────────────────────────────────────────────

    // POST /admin/groups
    public function storeGroup(Request $request)
    {
        $validated = $request->validate([
            'project_id'  => 'required|exists:projects,id',
            'name'        => 'required|string|max:255',
            'description' => 'nullable|string',
            'members'     => 'nullable|array',
            'members.*'   => 'exists:users,id',
        ]);

        if (Group::where('project_id', $validated['project_id'])->exists()) {
            return response()->json(['message' => 'Ce projet a déjà un groupe.'], 422);
        }

        $group = Group::create([
            'project_id'  => $validated['project_id'],
            'name'        => $validated['name'],
            'description' => $validated['description'] ?? null,
        ]);

        if (!empty($validated['members'])) {
            $syncData = collect($validated['members'])->mapWithKeys(fn($id) => [
                $id => ['role' => 'member', 'joined_at' => now()]
            ])->all();
            $group->users()->sync($syncData);
        }

        return response()->json($group->load('users'), 201);
    }

    // PUT /admin/groups/{id}
    public function updateGroup(Request $request, $id)
    {
        $group = Group::findOrFail($id);

        $validated = $request->validate([
            'name'        => 'sometimes|required|string|max:255',
            'description' => 'nullable|string',
            'members'     => 'nullable|array',
            'members.*'   => 'exists:users,id',
        ]);

        $group->update([
            'name'        => $validated['name'] ?? $group->name,
            'description' => $validated['description'] ?? $group->description,
        ]);

        if (array_key_exists('members', $validated)) {
            $syncData = collect($validated['members'] ?? [])->mapWithKeys(fn($id) => [
                $id => ['role' => 'member', 'joined_at' => now()]
            ])->all();
            $group->users()->sync($syncData);
        }

        return response()->json($group->load('users'));
    }

    // DELETE /admin/groups/{id}
    public function deleteGroup($id)
    {
        $group = Group::findOrFail($id);
        $group->users()->detach();
        $group->delete();

        return response()->json(null, 204);
    }
}