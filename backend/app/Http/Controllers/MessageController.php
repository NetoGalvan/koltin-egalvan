<?php

namespace App\Http\Controllers;

use App\Models\Message;
use App\Models\Channel;
use App\Models\DirectConversation;
use App\Models\User;
use App\Models\Notification;
use App\Jobs\BroadcastMessageJob;
use App\Jobs\CreateNotificationsJob;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class MessageController extends Controller
{
    /**
     * Send a message to a channel
     */
    public function sendToChannel(Request $request, $channelId)
    {
        $request->validate([
            'content' => 'required|string',
            'parent_message_id' => 'nullable|exists:messages,id',
        ]);

        $channel = Channel::findOrFail($channelId);

        // Create message
        $message = Message::create([
            'content' => $request->content,
            'user_id' => $request->user()->id,
            'channel_id' => $channelId,
            'parent_message_id' => $request->parent_message_id,
        ]);

        // Extract and save mentions - returns array of user IDs
        $mentionedUserIds = $this->processMentions($message);

        // Load relationships
        $message->load(['user', 'mentions', 'replies']);

        // Dispatch jobs to background queue
        BroadcastMessageJob::dispatch($message);

        // Create notifications for mentions
        if (!empty($mentionedUserIds)) {
            CreateNotificationsJob::dispatch($message, 'mention', $mentionedUserIds);
        }

        // If it's a thread reply, notify parent message author
        if ($request->parent_message_id) {
            CreateNotificationsJob::dispatch($message, 'thread_reply');
        }

        return response()->json([
            'message' => $message,
        ], 201);
    }

    /**
     * Send a direct message
     */
    public function sendDirectMessage(Request $request, $userId)
    {
        $request->validate([
            'content' => 'required|string',
            'parent_message_id' => 'nullable|exists:messages,id',
        ]);

        $recipientUser = User::findOrFail($userId);

        // Find or create conversation
        $conversation = DirectConversation::findOrCreate(
            $request->user()->id,
            $userId
        );

        // Create message
        $message = Message::create([
            'content' => $request->content,
            'user_id' => $request->user()->id,
            'direct_conversation_id' => $conversation->id,
            'parent_message_id' => $request->parent_message_id,
        ]);

        // Process mentions
        $mentionedUserIds = $this->processMentions($message);

        // Load relationships
        $message->load(['user', 'mentions', 'replies']);

        // Dispatch jobs to background queue
        BroadcastMessageJob::dispatch($message);
// Log::info('PAso el job--', ['mentionedUserIds' => $mentionedUserIds, 'message' => $message]);
Log::info('Metodo');
        // Create notification for direct message recipient (only if not a thread reply)
        if (!$request->parent_message_id) {
            CreateNotificationsJob::dispatch($message, 'direct_message');
        }

        // Create notifications for mentions
        if (!empty($mentionedUserIds)) {
            CreateNotificationsJob::dispatch($message, 'mention', $mentionedUserIds);
        }

        // If it's a thread reply, notify parent message author
        if ($request->parent_message_id) {
            CreateNotificationsJob::dispatch($message, 'thread_reply');
        }

        return response()->json([
            'message' => $message,
        ], 201);
    }

    /**
     * Get messages for a channel
     */
    public function getChannelMessages($channelId)
    {
        $messages = Message::where('channel_id', $channelId)
            ->whereNull('parent_message_id')
            ->with(['user', 'mentions', 'replies.user'])
            ->withCount('replies')
            ->latest()
            ->limit(50)
            ->get();

        return response()->json([
            'messages' => $messages,
        ], 200);
    }

    /**
     * Get messages for a direct conversation
     */
    public function getDirectMessages($userId, Request $request)
    {
        $conversation = DirectConversation::where(function ($query) use ($request, $userId) {
            $query->where('user_one_id', $request->user()->id)
                  ->where('user_two_id', $userId);
        })->orWhere(function ($query) use ($request, $userId) {
            $query->where('user_one_id', $userId)
                  ->where('user_two_id', $request->user()->id);
        })->first();

        if (!$conversation) {
            return response()->json(['messages' => []], 200);
        }

        $messages = Message::where('direct_conversation_id', $conversation->id)
            ->whereNull('parent_message_id')
            ->with(['user', 'mentions', 'replies.user'])
            ->withCount('replies')
            ->latest()
            ->limit(50)
            ->get();

        return response()->json([
            'messages' => $messages,
        ], 200);
    }

    /**
     * Get thread replies for a message
     */
    public function getThreadReplies($messageId)
    {
        $parentMessage = Message::with(['user', 'mentions'])->findOrFail($messageId);
        $replies = Message::where('parent_message_id', $messageId)
            ->with(['user', 'mentions'])
            ->latest()
            ->get();

        return response()->json([
            'parent_message' => $parentMessage,
            'replies' => $replies,
        ], 200);
    }

    /**
     * Process mentions in message content
     * Returns array of mentioned user IDs
     */
    private function processMentions(Message $message): array
    {
        // Match @username patterns
        preg_match_all('/@(\w+)/', $message->content, $matches);

        if (empty($matches[1])) {
            return [];
        }

        $usernames = $matches[1];

        // Find mentioned users by name
        $mentionedUsers = User::whereIn(DB::raw('LOWER(name)'), array_map('strtolower', $usernames))->get();

        if ($mentionedUsers->isEmpty()) {
            return [];
        }

        // Attach mentions
        $message->mentions()->attach($mentionedUsers->pluck('id'));

        // Return user IDs for notification creation
        return $mentionedUsers->pluck('id')->toArray();
    }
}
