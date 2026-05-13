<?php
require_once __DIR__ . '/vendor/autoload.php';

use App\Controllers\ApiController;

$api = new ApiController();
$api->handleRequest();
