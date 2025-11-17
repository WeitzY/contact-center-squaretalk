<?php

namespace Database\Factories;

use App\Models\Interaction;
use App\Models\Contact;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Interaction>
 */
class InteractionFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'contact_id' => Contact::factory(),
            'type' => fake()->randomElement(['call', 'email', 'note']),
            'timestamp' => fake()->dateTimeBetween('-1 year', 'now'),
            'note' => fake()->sentence(),
        ];
    }
}

