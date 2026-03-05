<?php
namespace App\Http\Controllers;

use App\Models\Project;
use App\Models\Group;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ProjectController extends Controller
{
    public function index()
    {
        $projects = Project::with('group.users')->latest()->get();
        return response()->json($projects);
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'status' => 'required|in:draft,active,completed',
            'start_date' => 'nullable|date',
            'end_date' => 'nullable|date|after_or_equal:start_date',
            'image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',

        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $project = Project::create($request->all());

        return response()->json([
            'message' => 'Projet créé avec succès',
            'project' => $project
        ], 201);
    }

    public function show($id)
    {
        $project = Project::with('group.users')->findOrFail($id);
        return response()->json($project);
    }

    public function update(Request $request, $id)
    {
        $project = Project::findOrFail($id);

        $validator = Validator::make($request->all(), [
            'name' => 'sometimes|required|string|max:255',
            'description' => 'nullable|string',
            'status' => 'sometimes|required|in:draft,active,completed',
            'start_date' => 'nullable|date',
            'end_date' => 'nullable|date|after_or_equal:start_date',
            
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $project->update($request->all());

        return response()->json([
            'message' => 'Projet mis à jour avec succès',
            'project' => $project
        ]);
    }

    public function destroy($id)
    {
        $project = Project::findOrFail($id);
        $project->delete();

        return response()->json(['message' => 'Projet supprimé avec succès']);
    }

    // Assigner un chercheur à un projet
    public function assignUser(Request $request, $id)
    {
        $project = Project::findOrFail($id);
        
        $group = $project->group;
        if (!$group) {
            $group = Group::create([
                'project_id' => $project->id,
                'name' => $project->name . ' - Groupe',
                'description' => 'Groupe du projet ' . $project->name
            ]);
        }

        $group->addMember(
            \App\Models\User::findOrFail($request->user_id),
            $request->role ?? 'member'
        );

        return response()->json([
            'message' => 'Chercheur assigné au projet',
            'project' => $project->load('group.users')
        ]);
    }
}
