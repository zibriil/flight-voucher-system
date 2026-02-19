<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class VoucherTest extends TestCase
{
    use RefreshDatabase;

    public function test_generate_voucher_success(): void
    {
        $payload = [
            'name' => 'Sarah',
            'id' => '98123',
            'flightNumber' => 'GA102',
            'date' => '2025-07-12',
            'aircraft' => 'Airbus 320'
        ];

        $response = $this->postJson('/api/generate', $payload);

        $response->assertStatus(201)
            ->assertJsonPath('success', true)
            ->assertJsonStructure([
                'success',
                'seats'
            ]);

        $this->assertIsArray($response->json('seats'));
        $this->assertCount(3, $response->json('seats'));
    }

    public function test_cannot_generate_duplicate_voucher(): void
    {
        $payload = [
            'name' => 'Sarah',
            'id' => '98123',
            'flightNumber' => 'GA102',
            'date' => '2025-07-12',
            'aircraft' => 'Airbus 320'
        ];

        $this->postJson('/api/generate', $payload);

        $response = $this->postJson('/api/generate', $payload);

        $response->assertStatus(409)
            ->assertJsonPath('success', false);
    }

    public function test_check_endpoint_flow(): void
    {
        $checkPayload = [
            'flightNumber' => 'GA102',
            'date' => '2025-07-12'
        ];

        $this->postJson('/api/check', $checkPayload)
            ->assertStatus(200)
            ->assertJsonPath('exists', false);

        $this->postJson('/api/generate', [
            'name' => 'Sarah',
            'id' => '98123',
            'flightNumber' => 'GA102',
            'date' => '2025-07-12',
            'aircraft' => 'Airbus 320'
        ]);

        $this->postJson('/api/check', $checkPayload)
            ->assertStatus(200)
            ->assertJsonPath('exists', true);
    }

    public function test_validation_error(): void
    {
        $response = $this->postJson('/api/generate', []);

        $response->assertStatus(422)
            ->assertJsonValidationErrors([
                'name',
                'id',
                'flightNumber',
                'date',
                'aircraft'
            ]);
    }
}
