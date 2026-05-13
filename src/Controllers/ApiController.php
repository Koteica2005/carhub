<?php

namespace App\Controllers;

use App\Models\CarRepository;

class ApiController
{
    private CarRepository $carRepository;

    public function __construct()
    {
        $this->carRepository = new CarRepository();
    }

    public function handleRequest(): void
    {
        header('Content-Type: application/json; charset=utf-8');

        if (isset($_GET['id'])) {
            $id = (int)$_GET['id'];
            $car = $this->carRepository->findById($id);

            if ($car !== null) {
                echo json_encode($car);
            } else {
                http_response_code(404);
                echo json_encode(["error" => "Car not found"]);
            }
            exit;
        }

        // Повертаємо всі дані
        echo json_encode($this->carRepository->getAll());
    }
}
