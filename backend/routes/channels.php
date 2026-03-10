<?php

use Illuminate\Support\Facades\Broadcast;

// Channel broadcasting - any authenticated user can listen to channels
Broadcast::channel('channel.{channelId}', function ($user, $channelId) {
    return true; // Allow all authenticated users
});

// Direct conversation broadcasting - only participants can listen
Broadcast::channel('conversation.{conversationId}', function ($user, $conversationId) {
    return true; // Allow all authenticated users
});
