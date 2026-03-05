<?php
namespace App\Http\Controllers;

use App\Models\Equipement;
use Illuminate\Http\Request;

class EquipementController extends Controller
{
    // GET /api/equipements  — accessible à tous (public)
    public function index()
    {
        return response()->json(
            Equipement::orderBy('id')->get()
        );
    }

    // POST /api/equipements  — admin uniquement
    public function store(Request $request)
    {
        $data = $request->validate([
            'numero'      => 'nullable|string|max:20',
            'nature'      => 'required|string|max:500',
            'description' => 'nullable|string',
            'lieu'        => 'nullable|string|max:255',
            'statut'      => 'in:disponible,en_attente',
        ]);

        return response()->json(Equipement::create($data), 201);
    }

    // PUT /api/equipements/{id}  — admin uniquement
    public function update(Request $request, Equipement $equipement)
    {
        $data = $request->validate([
            'numero'      => 'nullable|string|max:20',
            'nature'      => 'required|string|max:500',
            'description' => 'nullable|string',
            'lieu'        => 'nullable|string|max:255',
            'statut'      => 'in:disponible,en_attente',
        ]);

        $equipement->update($data);
        return response()->json($equipement);
    }

    // DELETE /api/equipements/{id}  — admin uniquement
    public function destroy(Equipement $equipement)
    {
        $equipement->delete();
        return response()->json(['message' => 'Supprimé avec succès.']);
    }
}

?>