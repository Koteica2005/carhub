<?php

namespace App\Controllers;

class PageController
{
    private array $allowedPages = ['home', 'shop', 'bmw-e34', 'bmw-e39', 'mercedes-w140'];
    private string $defaultPage = 'home';

    public function getRequestedPage(): string
    {
        $page = isset($_GET['page']) ? $_GET['page'] : $this->defaultPage;

        if (!in_array($page, $this->allowedPages)) {
            $page = $this->defaultPage;
        }

        return $page;
    }

    public function getPageTitle(string $page): string
    {
        return 'Світ автомобілів' . ($page !== 'home' ? ' | ' . ucfirst($page) : '');
    }

    public function renderContent(string $page): void
    {
        include "pages/{$page}.php";
    }
}
