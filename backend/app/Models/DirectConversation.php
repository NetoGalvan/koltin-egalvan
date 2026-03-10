<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class DirectConversation extends Model
{
     use HasFactory;

     protected $fillable = [
        'user_one_id',
        'user_two_id',
    ];

    /**
     * First user in the conversation
     */
    public function userOne()
    {
        return $this->belongsTo(User::class, 'user_one_id');
    }

    /**
     * Second user in the conversation
     */
    public function userTwo()
    {
        return $this->belongsTo(User::class, 'user_two_id');
    }

    /**
     * Messages in this conversation
     */
    public function messages()
    {
        return $this->hasMany(Message::class)->latest();
    }

    /**
     * Get the other user in the conversation
     */
    public function getOtherUser($userId)
    {
        return $this->user_one_id == $userId ? $this->userTwo : $this->userOne;
    }

    /**
     * Find or create a conversation between two users
     */
    public static function findOrCreate($userOneId, $userTwoId)
    {
        // Ensure consistent ordering (lower ID first)
        $ids = [$userOneId, $userTwoId];
        sort($ids);

        return self::firstOrCreate([
            'user_one_id' => $ids[0],
            'user_two_id' => $ids[1],
        ]);
    }
}
