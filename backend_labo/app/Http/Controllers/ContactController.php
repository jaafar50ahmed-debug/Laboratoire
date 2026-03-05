<?php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Contact;
use Illuminate\Support\Facades\Auth;

class ContactController extends Controller
{
    // Enregistrement d’un nouveau message (public)
    public function store(Request $request)
    {
        $request->validate([
            'nom' => 'required|string',
            'prenom' => 'required|string',
            'email' => 'required|email',
            'message' => 'required|string',
            'destinataire' => 'required|string',
        ]);

        $contact = Contact::create($request->all());

        return response()->json(['success' => true, 'message' => 'Message enregistré', 'data' => $contact]);
    }

    // Liste des messages (admin)
    public function index()
    {
        return Contact::orderBy('created_at', 'desc')->get();
    }

    // Détail d’un message (admin)
    public function show($id)
    {
        return Contact::findOrFail($id);
    }

    // Marquer comme traité (admin)
    public function marquerTraite($id)
    {
        $contact = Contact::findOrFail($id);
        $contact->status = 'traite';
        $contact->traite_par = Auth::id();
        $contact->lu_at = now();
        $contact->save();

        return response()->json(['success' => true, 'message' => 'Message marqué comme traité']);
    }

    // Supprimer un message (admin)
    public function destroy($id)
    {
        $contact = Contact::findOrFail($id);
        $contact->delete();

        return response()->json(['success' => true, 'message' => 'Message supprimé']);
    }

    // Statistiques (admin)
    public function stats()
    {
        return [
            'total' => Contact::count(),
            'nouveau' => Contact::where('status', 'nouveau')->count(),
            'lu' => Contact::where('status', 'lu')->count(),
            'traite' => Contact::where('status', 'traite')->count(),
            'archive' => Contact::where('status', 'archive')->count(),
        ];
    }
}