<?php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        $credentials = $request->validate([
            'email'    => 'required|email',
            'password' => 'required'
        ]);

        if (!Auth::attempt($credentials)) {
            return response()->json(['message' => 'Credenciales inválidas'], 401);
        }

        $user = Auth::user();

        if (!$user->active) {
            Auth::logout(); // Cierra sesión si el usuario no está activo
            return response()->json(['message' => 'Usuario inactivo'], 403);
        }

        // Regenera sesión (para Sanctum/cookies)
        $request->session()->regenerate();

        return response()->json([
            'user' => $user
        ]);
    }
}
