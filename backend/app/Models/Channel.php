<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Channel extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'description',
        'is_private',
    ];

    protected function casts(): array
    {
        return [
            'is_private' => 'boolean',
        ];
    }

    /**
     * Users who are members of this channel
     */
    public function users()
    {
        return $this->belongsToMany(User::class)->withTimestamps();
    }

    /**
     * Messages in this channel
     */
    public function messages()
    {
        return $this->hasMany(Message::class)->whereNull('parent_message_id')->latest();
    }

    /**
     * All messages including threads
     */
    public function allMessages()
    {
        return $this->hasMany(Message::class)->latest();
    }
}
