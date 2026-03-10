<?php

namespace App\Jobs;

use App\Models\Message;
use App\Models\Notification;
use App\Models\User;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\DB;

class CreateNotificationsJob implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    /**
     * Create a new job instance.
     * This job creates notifications for users in background
     */
    public function __construct(
        public Message $message,
        public string $type,
        public ?array $userIds = null
    ) {}

    /**
     * Execute the job.
     * Creates notifications for specified users or extracts from message
     */
    public function handle(): void
    {
        $usersToNotify = [];

        switch ($this->type) {
            case 'mention':
                // Notify mentioned users
                if ($this->userIds) {
                    $usersToNotify = $this->userIds;
                }
                break;

            case 'direct_message':
                // Notify the recipient of direct message
                if ($this->message->direct_conversation_id) {
                    $conversation = $this->message->directConversation;
                    $recipientId = $conversation->user_one_id === $this->message->user_id
                        ? $conversation->user_two_id
                        : $conversation->user_one_id;
                    $usersToNotify = [$recipientId];
                }
                break;

            case 'thread_reply':
                // Notify parent message author
                if ($this->message->parent_message_id) {
                    $parentMessage = $this->message->parent;
                    if ($parentMessage && $parentMessage->user_id !== $this->message->user_id) {
                        $usersToNotify = [$parentMessage->user_id];
                    }
                }
                break;
        }

        // Create notifications in batch
        $notifications = [];
        foreach ($usersToNotify as $userId) {
            $notifications[] = [
                'user_id' => $userId,
                'message_id' => $this->message->id,
                'type' => $this->type,
                'is_read' => false,
                'created_at' => now(),
                'updated_at' => now(),
            ];
        }

        if (!empty($notifications)) {
            Notification::insert($notifications);
        }
    }
}
