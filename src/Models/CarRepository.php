<?php

namespace App\Models;

class CarRepository
{
    private array $cars = [
        [
            "id" => 1,
            "brand" => "BMW",
            "model" => "5 Series (E34)",
            "year" => 1987,
            "hp" => 340,
            "image" => "images/e342.jpg"
        ],
        [
            "id" => 2,
            "brand" => "BMW",
            "model" => "5 Series (E39)",
            "year" => 1995,
            "hp" => 280,
            "image" => "images/e39.jpg"
        ],
        [
            "id" => 3,
            "brand" => "Mercedes-Benz",
            "model" => "S-Class (W140)",
            "year" => 1991,
            "hp" => 394,
            "image" => "images/w140.jpg"
        ]
    ];

    public function getAll(): array
    {
        return $this->cars;
    }

    public function findById(int $id): ?array
    {
        $result = array_filter($this->cars, function ($car) use ($id) {
            return $car['id'] === $id;
        });

        if (count($result) > 0) {
            return array_values($result)[0];
        }

        return null;
    }
}
