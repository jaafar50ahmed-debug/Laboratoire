<?php
namespace App\Http\Controllers;

use App\Models\Article;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ArticleController extends Controller
{
    public function index()
    {
        $articles = Article::published()
                          ->with('author')
                          ->latest('published_at')
                          ->get();
        return response()->json($articles);
    }

    public function myArticles(Request $request)
    {
        $articles = Article::where('user_id', $request->user()->id)
                          ->with('author')
                          ->latest()
                          ->get();
        return response()->json($articles);
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'content' => 'required|string',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $article = Article::create([
            'title' => $request->title,
            'content' => $request->content,
            'user_id' => $request->user()->id,
        ]);

        return response()->json([
            'message' => 'Article créé en brouillon',
            'article' => $article
        ], 201);
    }

    public function show($id)
    {
        $article = Article::with('author')->findOrFail($id);
        return response()->json($article);
    }

    public function update(Request $request, $id)
    {
        $article = Article::findOrFail($id);

        // Vérifier que l'utilisateur est l'auteur
        if ($article->user_id !== $request->user()->id && !$request->user()->isAdmin()) {
            return response()->json(['message' => 'Non autorisé'], 403);
        }

        $validator = Validator::make($request->all(), [
            'title' => 'sometimes|required|string|max:255',
            'content' => 'sometimes|required|string',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $article->update($request->all());

        return response()->json([
            'message' => 'Article mis à jour',
            'article' => $article
        ]);
    }

    public function publish($id)
    {
        $article = Article::findOrFail($id);
        $article->publish();

        return response()->json([
            'message' => 'Article publié avec succès',
            'article' => $article
        ]);
    }

    public function destroy($id)
    {
        $article = Article::findOrFail($id);
        $article->delete();

        return response()->json(['message' => 'Article supprimé']);
    }
}