<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('messages', function (Blueprint $table) {
            $table->id();
            $table->text('content'); // Message content
            $table->foreignId('user_id')->constrained()->onDelete('cascade'); // Author

            // Polymorphic relationship - message can belong to channel or direct conversation
            $table->foreignId('channel_id')->nullable()->constrained()->onDelete('cascade');
            $table->foreignId('direct_conversation_id')->nullable()->constrained()->onDelete('cascade');

            // Thread support - reply to another message
            $table->foreignId('parent_message_id')->nullable()->constrained('messages')->onDelete('cascade');

            $table->timestamps();

            // Index for faster queries
            $table->index(['channel_id', 'created_at']);
            $table->index(['direct_conversation_id', 'created_at']);
            $table->index('parent_message_id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('messages');
    }
};
