<?php

namespace App\Jobs;

use App\Events\MessageSent;
use App\Models\Message;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Log;

class BroadcastMessageJob implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    /**
     * Create a new job instance.
     * This job broadcasts a message to WebSocket channels in background
     */
    public function __construct(
        public Message $message
    ) {}

    /**
     * Execute the job.
     * Broadcasts the message event to connected WebSocket clients
     */
    public function handle(): void
    {
        Log::info('Job--BroadcastMessageJob START');

        broadcast(new MessageSent($this->message))->toOthers();

        Log::info('Job--BroadcastMessageJob END');
    }
}
