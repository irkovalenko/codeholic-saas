<?php

namespace Database\Seeders;

use App\Models\Feature;
use App\Models\Package;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        User::factory()->create([
            'name' => 'Stitch',
            'email' => 'iko905744@gmail.com',
            'password' => bcrypt('123.321Aa'),
        ]);

        Feature::create([
            'image' => 'https://as1.ftcdn.net/jpg/01/77/58/96/1000_F_177589663_bu47gHV0HmCJCyeHiRM1JKoDkbRIG9dh.jpg',
            'route_name' => 'feature1.index',
            'name' => 'Calculate Sum',
            'description' => 'Calculate sum of two numbers',
            'required_credits' => 1,
            'active' => true,
        ]);

        Feature::create([
            'image' => 'https://cdn-icons-png.freepik.com/512/929/929430.png',
            'route_name' => 'feature2.index',
            'name' => 'Calculate Difference',
            'description' => 'Calculate difference of two numbers',
            'required_credits' => 3,
            'active' => true,
        ]);

        Package::create([
            'name' => 'Basic',
            'price' => 5,
            'credits' => 20

        ]);

        Package::create([
            'name' => 'Silver',
            'price' => 20,
            'credits' => 100

        ]);

        Package::create([
            'name' => 'Golden',
            'price' => 50,
            'credits' => 500

        ]);
    }
}
