<?php

namespace Database\Seeders;

use App\Models\Contact;
use App\Models\Interaction;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class InteractionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $contacts = Contact::all();
        $types = ['call', 'email', 'note'];
        
        $interactionTemplates = [
            'call' => [
                'Discussed project requirements and timeline',
                'Follow-up call regarding proposal',
                'Scheduled meeting for next week',
                'Addressed technical questions',
                'Confirmed contract details',
            ],
            'email' => [
                'Sent proposal document',
                'Requested additional information',
                'Shared project updates',
                'Forwarded relevant documentation',
                'Confirmed meeting schedule',
            ],
            'note' => [
                'Client interested in premium package',
                'Needs to discuss with team before decision',
                'Very satisfied with current service',
                'Requested callback next month',
                'Mentioned competitor pricing',
            ],
        ];

        foreach ($contacts as $contact) {
            // Create 2-5 interactions per contact
            $interactionCount = rand(2, 5);
            
            for ($i = 0; $i < $interactionCount; $i++) {
                $type = $types[array_rand($types)];
                $note = $interactionTemplates[$type][array_rand($interactionTemplates[$type])];
                
                Interaction::create([
                    'contact_id' => $contact->id,
                    'type' => $type,
                    'timestamp' => now()->subDays(rand(1, 60))->subHours(rand(0, 23)),
                    'note' => $note,
                ]);
            }
        }
    }
}
