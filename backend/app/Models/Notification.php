<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Notification extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'message_id',
        'type',
        'is_read',
    ];

    protected function casts(): array
    {
        return [
            'is_read' => 'boolean',
        ];
    }

    /**
     * User who receives this notification
     */
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Message that triggered this notification
     */
    public function message()
    {
        return $this->belongsTo(Message::class);
    }
}
