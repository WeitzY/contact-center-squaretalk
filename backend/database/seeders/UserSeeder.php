<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $users = [
            [
                'name' => 'Admin User',
                'email' => 'admin@example.com',
                'password' => Hash::make('password'),
            ],
            [
                'name' => 'John Manager',
                'email' => 'john.manager@example.com',
                'password' => Hash::make('password'),
            ],
            [
                'name' => 'Sarah Agent',
                'email' => 'sarah.agent@example.com',
                'password' => Hash::make('password'),
            ],
            [
                'name' => 'Mike Support',
                'email' => 'mike.support@example.com',
                'password' => Hash::make('password'),
            ],
            [
                'name' => 'Emily Staff',
                'email' => 'emily.staff@example.com',
                'password' => Hash::make('password'),
            ],
        ];

        foreach ($users as $user) {
            User::create($user);
        }
    }
}

