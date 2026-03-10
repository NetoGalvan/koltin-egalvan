<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Message extends Model
{
    use HasFactory;

    protected $fillable = [
        'content',
        'user_id',
        'channel_id',
        'direct_conversation_id',
        'parent_message_id',
    ];

    /**
     * The relationships that should always be loaded.
    */
    protected $with = ['user'];


    /**
     * User who sent the message
     */
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Channel this message belongs to (if channel message)
     */
    public function channel()
    {
        return $this->belongsTo(Channel::class);
    }

    /**
     * Direct conversation this message belongs to (if DM)
     */
    public function directConversation()
    {
        return $this->belongsTo(DirectConversation::class);
    }

    /**
     * Parent message (if this is a thread reply)
     */
    public function parent()
    {
        return $this->belongsTo(Message::class, 'parent_message_id');
    }

    /**
     * Thread replies to this message
     */
    public function replies()
    {
        return $this->hasMany(Message::class, 'parent_message_id')->latest();
    }

    /**
     * Users mentioned in this message
     */
    public function mentions()
    {
        return $this->belongsToMany(User::class, 'message_mentions')->withTimestamps();
    }

    /**
     * Notifications related to this message
     */
    public function notifications()
    {
        return $this->hasMany(Notification::class);
    }

    /**
     * Check if this message is a thread reply
     */
    public function isThreadReply()
    {
        return !is_null($this->parent_message_id);
    }

    /**
     * Get count of replies
     */
    public function repliesCount()
    {
        return $this->replies()->count();
    }
}
