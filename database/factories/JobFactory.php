<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Job>
 */
class JobFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $titles = [
            'Software Engineer', 'Product Manager', 'UX Designer', 'Data Scientist', 'Marketing Specialist',
            'Sales Manager', 'HR Coordinator', 'Financial Analyst', 'Project Manager', 'Customer Support'
        ];
        
        $title = $this->faker->randomElement($titles);

        return [
            'title_en' => $title,
            'title_ar' => 'وظيفه ' . $title, // Simple transliteration or placeholder for Arabic
            'description_en' => $this->faker->paragraphs(3, true),
            'description_ar' => $this->faker->paragraphs(3, true), // Ideally Arabic faker, but using English text for now is safer than broken chars
            'location' => $this->faker->city(),
            'is_active' => true,
        ];
    }
}
