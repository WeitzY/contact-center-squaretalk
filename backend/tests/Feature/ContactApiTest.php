<?php

namespace Tests\Feature;

use App\Models\Contact;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Tests\TestCase;

class ContactApiTest extends TestCase
{
    use RefreshDatabase, WithFaker;

    protected $user;
    protected $token;

    protected function setUp(): void
    {
        parent::setUp();
        
        // Create a user and authenticate
        $this->user = User::factory()->create();
        $this->token = $this->user->createToken('test-token')->plainTextToken;
    }

    /**
     * Test getting list of contacts.
     */
    public function test_can_get_contacts_list(): void
    {
        Contact::factory()->count(5)->create();

        $response = $this->withHeaders([
            'Authorization' => 'Bearer ' . $this->token,
            'Accept' => 'application/json',
        ])->get('/api/contacts');

        $response->assertStatus(200)
                 ->assertJsonStructure([
                     'data' => [
                         '*' => ['id', 'name', 'email', 'phone', 'company', 'created_at', 'updated_at']
                     ]
                 ]);
    }

    /**
     * Test creating a new contact.
     */
    public function test_can_create_contact(): void
    {
        $contactData = [
            'name' => $this->faker->name,
            'email' => $this->faker->unique()->safeEmail,
            'phone' => $this->faker->phoneNumber,
            'company' => $this->faker->company,
        ];

        $response = $this->withHeaders([
            'Authorization' => 'Bearer ' . $this->token,
            'Accept' => 'application/json',
        ])->postJson('/api/contacts', $contactData);

        $response->assertStatus(201)
                 ->assertJsonStructure([
                     'message',
                     'data' => ['id', 'name', 'email', 'phone', 'company']
                 ]);

        $this->assertDatabaseHas('contacts', ['email' => $contactData['email']]);
    }

    /**
     * Test getting a single contact with interactions.
     */
    public function test_can_get_single_contact(): void
    {
        $contact = Contact::factory()->create();

        $response = $this->withHeaders([
            'Authorization' => 'Bearer ' . $this->token,
            'Accept' => 'application/json',
        ])->get('/api/contacts/' . $contact->id);

        $response->assertStatus(200)
                 ->assertJsonStructure([
                     'data' => ['id', 'name', 'email', 'phone', 'company', 'interactions']
                 ]);
    }

    /**
     * Test updating a contact.
     */
    public function test_can_update_contact(): void
    {
        $contact = Contact::factory()->create();
        
        $updateData = [
            'name' => 'Updated Name',
            'email' => $contact->email,
            'phone' => '+1-555-9999',
            'company' => 'Updated Company',
        ];

        $response = $this->withHeaders([
            'Authorization' => 'Bearer ' . $this->token,
            'Accept' => 'application/json',
        ])->putJson('/api/contacts/' . $contact->id, $updateData);

        $response->assertStatus(200)
                 ->assertJson([
                     'message' => 'Contact updated successfully'
                 ]);

        $this->assertDatabaseHas('contacts', ['name' => 'Updated Name']);
    }

    /**
     * Test deleting a contact.
     */
    public function test_can_delete_contact(): void
    {
        $contact = Contact::factory()->create();

        $response = $this->withHeaders([
            'Authorization' => 'Bearer ' . $this->token,
            'Accept' => 'application/json',
        ])->delete('/api/contacts/' . $contact->id);

        $response->assertStatus(200)
                 ->assertJson([
                     'message' => 'Contact deleted successfully'
                 ]);

        $this->assertDatabaseMissing('contacts', ['id' => $contact->id]);
    }

    /**
     * Test validation error when creating contact without required fields.
     */
    public function test_cannot_create_contact_without_required_fields(): void
    {
        $response = $this->withHeaders([
            'Authorization' => 'Bearer ' . $this->token,
            'Accept' => 'application/json',
        ])->postJson('/api/contacts', []);

        $response->assertStatus(422)
                 ->assertJsonValidationErrors(['name', 'email']);
    }

    /**
     * Test that unauthenticated users cannot access contacts.
     */
    public function test_unauthenticated_user_cannot_access_contacts(): void
    {
        $response = $this->getJson('/api/contacts');

        $response->assertStatus(401);
    }
}
