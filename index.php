<?php
require_once __DIR__ . '/vendor/autoload.php';

use App\Controllers\PageController;

$pageController = new PageController();
$page = $pageController->getRequestedPage();
?>
<!DOCTYPE html>
<html lang="uk">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo $pageController->getPageTitle($page); ?></title>
    
    <link rel="stylesheet" href="css/styles.css">
    
    <?php if ($page === 'home'): ?>
        <link rel="stylesheet" href="css/mobile.css" media="screen and (max-width: 768px)">
    <?php endif; ?>

    <?php if ($page === 'shop'): ?>
        <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700&display=swap" rel="stylesheet">
        <link rel="stylesheet" href="css/shop.css">
        <script src="https://unpkg.com/vue@3/dist/vue.global.js"></script>
    <?php endif; ?>

    <?php if ($page === 'bmw-e34'): ?>
        <link rel="stylesheet" href="css/e34-style.css">
    <?php endif; ?>

    <?php if ($page === 'bmw-e39'): ?>
        <link rel="stylesheet" href="css/bmw-e39-style.css">
    <?php endif; ?>
</head>
<body <?php if ($page === 'mercedes-w140') echo 'style="background: #000; color: white;"'; ?>>
    <?php $pageController->renderContent($page); ?>
</body>
</html>
