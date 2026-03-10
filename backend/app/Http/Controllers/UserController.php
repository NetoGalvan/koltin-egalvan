<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;

class UserController extends Controller
{
    /**
     * Get all users (for DM user list)
     */
    public function index(Request $request)
    {
        $users = User::where('id', '!=', $request->user()->id)->get();

        return response()->json([
            'users' => $users,
        ], 200);
    }

    /**
     * Get single user
     */
    public function show($id)
    {
        $user = User::findOrFail($id);

        return response()->json([
            'user' => $user,
        ], 200);
    }
}
