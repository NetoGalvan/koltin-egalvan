<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\ChannelController;
use App\Http\Controllers\MessageController;
use App\Http\Controllers\NotificationController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Route;


// Public routes (no authentication required)
Route::post('/login', [AuthController::class, 'login']);

// Protected routes (require Bearer token authentication)
Route::middleware('auth:sanctum')->group(function () {

    // Auth routes
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);

    // User routes
    Route::get('/users', [UserController::class, 'index']);
    Route::get('/users/{id}', [UserController::class, 'show']);

    // Channel routes
    Route::get('/channels', [ChannelController::class, 'index']);
    Route::get('/channels/my', [ChannelController::class, 'myChannels']);
    Route::get('/channels/{id}', [ChannelController::class, 'show']);
    Route::post('/channels/{id}/join', [ChannelController::class, 'join']);
    Route::post('/channels/{id}/leave', [ChannelController::class, 'leave']);

    // Message routes - Channels
    Route::post('/channels/{channelId}/messages', [MessageController::class, 'sendToChannel']);
    Route::get('/channels/{channelId}/messages', [MessageController::class, 'getChannelMessages']);

    // Message routes - Direct Messages
    Route::post('/users/{userId}/messages', [MessageController::class, 'sendDirectMessage']);
    Route::get('/users/{userId}/messages', [MessageController::class, 'getDirectMessages']);

    // Thread routes
    Route::get('/messages/{messageId}/thread', [MessageController::class, 'getThreadReplies']);

    // Notification routes
    Route::get('/notifications', [NotificationController::class, 'index']);
    Route::get('/notifications/unread-count', [NotificationController::class, 'unreadCount']);
    Route::patch('/notifications/{id}/read', [NotificationController::class, 'markAsRead']);
    Route::post('/notifications/mark-all-read', [NotificationController::class, 'markAllAsRead']);
});

// Check endpoint (for Docker healthcheck)
Route::get('/health', function () {
    try {
        DB::connection()->getPdo();
        $dbStatus = 'connected';
    } catch (\Exception $e) {
        $dbStatus = 'disconnected';
    }

    return response()->json([
        'status' => 'healthy',
        'database' => $dbStatus,
        'timestamp' => now()->toISOString(),
    ]);
});

Route::get('/ping', function () {
    return response()->json(['pong' => true]);
});
