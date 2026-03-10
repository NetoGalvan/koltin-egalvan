<?php

namespace App\Http\Controllers;

use App\Models\Channel;
use Illuminate\Http\Request;

class ChannelController extends Controller
{
    /**
     * Get all channels
     */
    public function index()
    {
        $channels = Channel::withCount('users')->get();

        return response()->json([
            'channels' => $channels,
        ], 200);
    }

    /**
     * Get single channel with messages
     */
    public function show($id)
    {
        $channel = Channel::with(['users', 'messages.mentions'])->findOrFail($id);

        return response()->json([
            'channel' => $channel,
        ], 200);
    }

    /**
     * Join a channel
     */
    public function join(Request $request, $id)
    {
        $channel = Channel::findOrFail($id);
        $user = $request->user();

        // Attach user to channel if not already a member
        if (!$channel->users()->where('user_id', $user->id)->exists()) {
            $channel->users()->attach($user->id);
        }

        return response()->json([
            'message' => 'Joined channel successfully',
            'channel' => $channel->load('users'),
        ], 200);
    }

    /**
     * Leave a channel
     */
    public function leave(Request $request, $id)
    {
        $channel = Channel::findOrFail($id);
        $user = $request->user();

        // Detach user from channel
        $channel->users()->detach($user->id);

        return response()->json([
            'message' => 'Left channel successfully',
        ], 200);
    }

    /**
     * Get user's joined channels
     */
    public function myChannels(Request $request)
    {
        $channels = $request->user()->channels()->withCount('users')->get();

        return response()->json([
            'channels' => $channels,
        ], 200);
    }
}
