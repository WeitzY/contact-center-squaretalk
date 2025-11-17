<?php

namespace Database\Seeders;

use App\Models\Contact;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class ContactSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $contacts = [
            ['name' => 'John Smith', 'email' => 'john.smith@example.com', 'phone' => '+1-555-0101', 'company' => 'Tech Corp'],
            ['name' => 'Sarah Johnson', 'email' => 'sarah.j@example.com', 'phone' => '+1-555-0102', 'company' => 'Design Studio'],
            ['name' => 'Michael Brown', 'email' => 'mbrown@example.com', 'phone' => '+1-555-0103', 'company' => 'Innovation Labs'],
            ['name' => 'Emily Davis', 'email' => 'emily.davis@example.com', 'phone' => '+1-555-0104', 'company' => 'StartUp Inc'],
            ['name' => 'David Wilson', 'email' => 'dwilson@example.com', 'phone' => '+1-555-0105', 'company' => 'Marketing Pro'],
            ['name' => 'Lisa Anderson', 'email' => 'lisa.a@example.com', 'phone' => '+1-555-0106', 'company' => 'Consulting Group'],
            ['name' => 'James Taylor', 'email' => 'jtaylor@example.com', 'phone' => '+1-555-0107', 'company' => 'Finance Solutions'],
            ['name' => 'Mary Martinez', 'email' => 'mary.m@example.com', 'phone' => '+1-555-0108', 'company' => 'Health Services'],
            ['name' => 'Robert Garcia', 'email' => 'robert.g@example.com', 'phone' => '+1-555-0109', 'company' => 'Legal Associates'],
            ['name' => 'Jennifer Lee', 'email' => 'jennifer.lee@example.com', 'phone' => '+1-555-0110', 'company' => 'Education Plus'],
            ['name' => 'William Thomas', 'email' => 'wthomas@example.com', 'phone' => '+1-555-0111', 'company' => 'Real Estate Co'],
            ['name' => 'Patricia White', 'email' => 'patricia.w@example.com', 'phone' => '+1-555-0112', 'company' => 'Media Networks'],
            ['name' => 'Christopher Harris', 'email' => 'chris.h@example.com', 'phone' => '+1-555-0113', 'company' => 'Auto Systems'],
            ['name' => 'Linda Clark', 'email' => 'linda.clark@example.com', 'phone' => '+1-555-0114', 'company' => 'Food Services'],
            ['name' => 'Daniel Lewis', 'email' => 'dlewis@example.com', 'phone' => '+1-555-0115', 'company' => 'Travel Agency'],
            ['name' => 'Karen Walker', 'email' => 'karen.w@example.com', 'phone' => '+1-555-0116', 'company' => 'Fashion Retail'],
            ['name' => 'Matthew Hall', 'email' => 'mhall@example.com', 'phone' => '+1-555-0117', 'company' => 'Sports Equipment'],
            ['name' => 'Nancy Allen', 'email' => 'nancy.a@example.com', 'phone' => '+1-555-0118', 'company' => 'Publishing House'],
            ['name' => 'Paul Young', 'email' => 'paul.young@example.com', 'phone' => '+1-555-0119', 'company' => 'Construction Ltd'],
            ['name' => 'Betty King', 'email' => 'betty.k@example.com', 'phone' => '+1-555-0120', 'company' => 'Insurance Group'],
            ['name' => 'Mark Wright', 'email' => 'mark.wright@example.com', 'phone' => '+1-555-0121', 'company' => 'Energy Solutions'],
            ['name' => 'Sandra Scott', 'email' => 'sandra.s@example.com', 'phone' => '+1-555-0122', 'company' => 'Environmental Co'],
            ['name' => 'Steven Green', 'email' => 'steven.g@example.com', 'phone' => '+1-555-0123', 'company' => 'Software Systems'],
            ['name' => 'Donna Adams', 'email' => 'donna.adams@example.com', 'phone' => '+1-555-0124', 'company' => 'Logistics Inc'],
            ['name' => 'Kevin Baker', 'email' => 'kevin.b@example.com', 'phone' => '+1-555-0125', 'company' => 'Security Services'],
            ['name' => 'Carol Nelson', 'email' => 'carol.n@example.com', 'phone' => '+1-555-0126', 'company' => 'Retail Chain'],
            ['name' => 'Brian Carter', 'email' => 'brian.c@example.com', 'phone' => '+1-555-0127', 'company' => 'Tech Solutions'],
            ['name' => 'Michelle Mitchell', 'email' => 'michelle.m@example.com', 'phone' => '+1-555-0128', 'company' => 'Hospitality Group'],
            ['name' => 'George Perez', 'email' => 'george.p@example.com', 'phone' => '+1-555-0129', 'company' => 'Manufacturing Corp'],
            ['name' => 'Dorothy Roberts', 'email' => 'dorothy.r@example.com', 'phone' => '+1-555-0130', 'company' => 'Telecom Services'],
        ];

        foreach ($contacts as $contact) {
            Contact::create($contact);
        }
    }
}
