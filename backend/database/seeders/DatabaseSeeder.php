<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Channel;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Create 10 test users
        $users = [
            ['name' => 'Ernesto', 'email' => 'egalvan@koltin.com', 'avatar' => ''],
            ['name' => 'Bob', 'email' => 'bob@koltin.com', 'avatar' => ''],
            ['name' => 'Carlos', 'email' => 'carlos@koltin.com', 'avatar' => ''],
            ['name' => 'Diana', 'email' => 'diana@koltin.com', 'avatar' => ''],
            ['name' => 'Erik', 'email' => 'erik@koltin.com', 'avatar' => ''],
            ['name' => 'Fatima', 'email' => 'fatima@koltin.com', 'avatar' => ''],
            ['name' => 'George', 'email' => 'george@koltin.com', 'avatar' => ''],
            ['name' => 'Hannah', 'email' => 'hannah@koltin.com', 'avatar' => ''],
            ['name' => 'Ivan', 'email' => 'ivan@koltin.com', 'avatar' => ''],
            ['name' => 'Julia', 'email' => 'julia@koltin.com', 'avatar' => ''],
        ];

        foreach ($users as $userData) {
            User::create([
                'name' => $userData['name'],
                'email' => $userData['email'],
                'password' => Hash::make('password'), // All users have password: "password"
                'avatar' => $userData['avatar'],
            ]);
        }

        // Create default channels
        $channels = [
            [
                'name' => 'general',
                'description' => 'General discussion for all team members',
                'is_private' => false,
            ],
            [
                'name' => 'development',
                'description' => 'Software development team discussions',
                'is_private' => false,
            ],
            [
                'name' => 'projects',
                'description' => 'Project updates and coordination',
                'is_private' => false,
            ],
            [
                'name' => 'marketing',
                'description' => 'Marketing team channel',
                'is_private' => false,
            ],
            [
                'name' => 'random',
                'description' => 'Random conversations and fun',
                'is_private' => false,
            ],
        ];

        foreach ($channels as $channelData) {
            $channel = Channel::create($channelData);

            // Add all users to general channel by default
            if ($channel->name === 'general') {
                $channel->users()->attach(User::pluck('id'));
            }
        }

        $this->command->info('Seeded 10 users and 5 channels successfully!');
        $this->command->info('All users can login with password: password');
    }
}
