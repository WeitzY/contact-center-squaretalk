<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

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
                'password' => 'password',
            ],
            [
                'name' => 'John Manager',
                'email' => 'john.manager@example.com',
                'password' => 'password',
            ],
            [
                'name' => 'Sarah Agent',
                'email' => 'sarah.agent@example.com',
                'password' => 'password',
            ],
            [
                'name' => 'Mike Support',
                'email' => 'mike.support@example.com',
                'password' => 'password',
            ],
            [
                'name' => 'Emily Staff',
                'email' => 'emily.staff@example.com',
                'password' => 'password',
            ],
        ];

        foreach ($users as $user) {
            User::firstOrCreate(['email' => $user['email']], $user);
        }
    }
}

