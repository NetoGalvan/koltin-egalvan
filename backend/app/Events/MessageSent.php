<?php

namespace App\Events;

use Illuminate\Broadcasting\Channel;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Broadcasting\PresenceChannel;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcast;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;
use App\Models\Message;
use Illuminate\Support\Facades\Log;

class MessageSent implements ShouldBroadcast
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    public $message;

    public function __construct(Message $message)
    {Log::info('Evento - MessageSent - Constructor');
        $this->message = $message->load(['user', 'mentions', 'replies']);
    }

    /**
     * Get the channels the event should broadcast on.
     * Broadcast to channel or direct conversation
     */
    public function broadcastOn(): array
    {
        $channels = [];
        Log::info('Evento - MessageSent - BroadcastOn');
        // Broadcast to channel if it's a channel message
        if ($this->message->channel_id) {
            $channels[] = new Channel('channel.' . $this->message->channel_id);
        }

        // Broadcast to direct conversation if it's a DM
        if ($this->message->direct_conversation_id) {
            $channels[] = new Channel('conversation.' . $this->message->direct_conversation_id);
        }

        return $channels;
    }

    /**
     * The event's broadcast name.
     */
    public function broadcastAs(): string
    {
        return 'message.sent';
    }

    /**
     * Get the data to broadcast.
     */
    public function broadcastWith(): array
    {
        return [
            'message' => $this->message,
        ];
    }
}
