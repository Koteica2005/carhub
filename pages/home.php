<nav class="nav-menu">
        <ul>
            <li><a href="#section1">Головна</a></li>
            <li><a href="#section2">Про авто</a></li>
            <li><a href="#section3">Бренди</a></li>
            <li><a href="?page=shop">Магазин</a></li>
            <li><a href="#section4">Технології</a></li>
            <li><a href="#section5">Майбутнє</a></li>
        </ul>
    </nav>

    <div id="section1" class="section section1">
        <div class="content">
            <h1>Світ автомобілів</h1>
            <p>Автомобіль — це транспортний засіб, призначений для перевезення людей та вантажів. Сучасні автомобілі
                поєднують комфорт, безпеку та новітні технології.</p>
        </div>
    </div>

    <div id="section2" class="section section2">
        <div class="full-screen-container">
            <h2 class="title">Світовий автопром</h2>
            <div class="car-card" id="sedan-trigger" style="cursor: pointer;">
                <div class="img-wrapper"><img src="images/22.jpg" alt="Седан"></div>
                <div class="car-name">Німеччина</div>
            </div>

            <div id="carModal" class="modal">
                <div class="modal-content">
                    <span class="close-button" id="carModalClose">&times;</span>
                    <h2 class="title" style="font-size: 2rem; margin-bottom: 20px;">Оберіть модель</h2>
                    <div class="grid-container">

                        <a href="?page=bmw-e34&modal=carModal" class="car-card">
                            <div class="img-wrapper"><img src="images/e342.jpg" alt="BMW E34"></div>
                            <div class="car-name">BMW E34</div>
                        </a>

                        <a href="?page=bmw-e39&modal=carModal" class="car-card model-card">
                            <div class="img-wrapper">
                                <img src="images/e39.jpg" alt="BMW E39">
                            </div>
                            <div class="car-name">BMW E39</div>
                        </a>
                        <a href="?page=mercedes-w140&modal=carModal" class="car-card">
                            <div class="img-wrapper">
                                <img src="images/w140.jpg" alt="Mercedes W140">
                            </div>
                            <div class="car-name">Mercedes W140</div>
                        </a>
                    </div>
                </div>
            </div>

            <div class="car-card" id="usa-trigger" style="cursor: pointer;">
                <div class="img-wrapper"><img src="images/23.jpg" alt="Позашляховик"></div>
                <div class="car-name">США</div>
            </div>

            <div class="car-card" id="italy-trigger" style="cursor: pointer;">
                <div class="img-wrapper"><img src="images/24.jpg" alt="Хетчбек"></div>
                <div class="car-name">Італія</div>
            </div>
            <div class="car-card" id="japan-trigger" style="cursor: pointer;">
                <div class="img-wrapper"><img src="images/25.jpg" alt="Купе"></div>
                <div class="car-name">Японія</div>
            </div>
        </div>
    </div>
    </div>
    <div id="section3" class="section section3">
        <div class="content">
            <h2>Відомі автомобільні бренди</h2>
            <ul>
                <li>BMW</li>
                <li>Mercedes-Benz</li>
                <li>Audi</li>
                <li>Ford</li>
            </ul>
        </div>
    </div>


    <div id="section4" class="section section4">
        <div class="content">
            <h2>Сучасні технології</h2>
            <ul>
                <li>Електродвигуни та гібридні системи</li>
                <li>Система автоматичного гальмування</li>
                <li>Камери кругового огляду</li>
                <li>Адаптивний круїз-контроль</li>
                <li>Автопілот</li>
            </ul>
        </div>
    </div>


    <div id="section5" class="section section5">
        <div class="content">
            <h2>Майбутнє автомобілів</h2>
            <p>Майбутнє автомобільної індустрії пов'язане з електромобілями, автономним керуванням та екологічно чистими
                технологіями.</p>
        </div>
    </div>

    <a href="#" class="back-to-top">↑</a>

    <!-- USA Modal -->
    <div id="usaModal" class="modal">
        <div class="modal-content">
            <span class="close-button" id="closeUsa">&times;</span>
            <h2 class="title" style="font-size: 2rem; margin-bottom: 20px;">Оберіть модель</h2>

            <div class="grid-container" style="display: flex; gap: 20px; justify-content: center; flex-wrap: wrap;">

                <a href="?page=ford-mustang&modal=usaModal" class="car-card">
                    <div class="img-wrapper">
                        <img src="images/ford.jpg" alt="Ford Mustang">
                    </div>
                    <div class="car-name">Ford Mustang Shelby GT500</div>
                </a>

                <a href="?page=dodge-charger&modal=usaModal" class="car-card">
                    <div class="img-wrapper">
                        <img src="images/Vip.jpg" alt="Dodge Viper">
                    </div>
                    <div class="car-name">Dodge Viper</div>
                </a>

                <a href="?page=dodge-charger&modal=usaModal" class="car-card">
                    <div class="img-wrapper">
                        <img src="images/Ply.jpg" alt="Plymouth Barracuda">
                    </div>
                    <div class="car-name">Plymouth Barracuda</div>
                </a>

                <a href="?page=dodge-charger&modal=usaModal" class="car-card">
                    <div class="img-wrapper">
                        <img src="images/Dodge.jpg" alt="Dodge Charger">
                    </div>
                    <div class="car-name">Dodge Charger 1969</div>
                </a>

                <a href="?page=dodge-charger&modal=usaModal" class="car-card">
                    <div class="img-wrapper">
                        <img src="images/SS.jpg" alt="Chevrolet Chevelle 1969">
                    </div>
                    <div class="car-name">Chevrolet Chevelle 1969</div>
                </a>

                <a href="?page=chevrolet-corvette&modal=usaModal" class="car-card">
                    <div class="img-wrapper">
                        <img src="images/air.jpg" alt="Chevrolet BEL AIR">
                    </div>
                    <div class="car-name">Chevrolet BEL AIR</div>
                </a>

                <a href="?page=dodge-charger&modal=usaModal" class="car-card">
                    <div class="img-wrapper">
                        <img src="images/edsel.jpg" alt="Edsel">
                    </div>
                    <div class="car-name">Edsel</div>
                </a>

                <a href="?page=dodge-charger&modal=usaModal" class="car-card">
                    <div class="img-wrapper">
                        <img src="images/T.jpg" alt="1927 Ford Model T">
                    </div>
                    <div class="car-name">1927 Ford Model T</div>
                </a>

            </div>
        </div>
    </div>

    <div id="italyModal" class="modal">
        <div class="modal-content">
            <span class="close-button" id="closeItaly">&times;</span>
            <h2 class="title" style="font-size: 2rem; margin-bottom: 20px;">Оберіть італійську модель</h2>
            <div class="grid-container" style="display: flex; gap: 20px; justify-content: center; flex-wrap: wrap;">
                <a href="?page=lamborghini-aventador&modal=italyModal" class="car-card">
                    <div class="img-wrapper"><img src="images/Evo.jpg" alt="Lamborghini Huracan EVO"></div>
                    <div class="car-name">Lamborghini Huracan EVO</div>
                </a>
                <a href="?page=lamborghini-aventador&modal=italyModal" class="car-card">
                    <div class="img-wrapper"><img src="images/458.jpg" alt="Ferrari 458"></div>
                    <div class="car-name">Ferrari 458</div>
                </a>
                <a href="?page=lamborghini-aventador&modal=italyModal" class="car-card">
                    <div class="img-wrapper"><img src="images/Giulia.jpg" alt="Alfa Romeo Giulia"></div>
                    <div class="car-name">Alfa Romeo Giulia</div>
                </a>

                <a href="?page=ferrari-f40&modal=italyModal" class="car-card">
                    <div class="img-wrapper"><img src="images/f40.jpg" alt="Ferrari F40"></div>
                    <div class="car-name">Ferrari F40</div>
                </a>
                <a href="?page=ferrari-f40&modal=italyModal" class="car-card">
                    <div class="img-wrapper"><img src="images/Cou.webp" alt="Ferrari F40"></div>
                    <div class="car-name">Lamborghini Countach</div>
                </a>

                <a href="?page=lamborghini-aventador&modal=italyModal" class="car-card">
                    <div class="img-wrapper"><img src="images/Bora.jpg" alt="Maserati Bora"></div>
                    <div class="car-name">1974 Maserati Bora</div>
                </a>

                <a href="?page=lamborghini-aventador&modal=italyModal" class="car-card">
                    <div class="img-wrapper"><img src="images/Fiat.jpg" alt="Fiat 500L 1973"></div>
                    <div class="car-name">1973 Fiat 500L</div>
                </a>

                <a href="?page=lamborghini-aventador&modal=italyModal" class="car-card">
                    <div class="img-wrapper"><img src="images/Sprint.jpg" alt="Maserati Bora"></div>
                    <div class="car-name">Alfa Romeo Giulia Sprint 1963</div>
                </a>

            </div>
        </div>
    </div>

    <div id="japanModal" class="modal">
        <div class="modal-content">
            <span class="close-button" id="closeJapan">&times;</span>
            <h2 class="title" style="font-size: 2rem; margin-bottom: 20px;">Оберіть японську модель</h2>
            <div class="grid-container" style="display: flex; gap: 20px; justify-content: center; flex-wrap: wrap;">
                <a href="?page=nissan-gtr&modal=japanModal" class="car-card">
                    <div class="img-wrapper"><img src="images/gtr.jpg" alt="Nissan GT-R"></div>
                    <div class="car-name">Nissan GT-R</div>
                </a>
                <a href="?page=toyota-supra&modal=japanModal" class="car-card">
                    <div class="img-wrapper"><img src="images/supra.jpg" alt="Toyota Supra"></div>
                    <div class="car-name">Toyota Supra</div>
                </a>
                <a href="?page=mazda-rx7&modal=japanModal" class="car-card">
                    <div class="img-wrapper"><img src="images/rx7.jpg" alt="Mazda RX-7"></div>
                    <div class="car-name">Mazda RX-7</div>
                </a>
            </div>
        </div>
    </div>

    <script src="js/script.js"></script>
    <script>
        // Демонстрація AJAX (fetch) запиту до api.php
        document.addEventListener('DOMContentLoaded', () => {
            console.log("Завантаження даних з API...");
            fetch('api.php')
                .then(response => response.json())
                .then(data => {
                    console.log("Отримані дані з API:", data);
                    // Можна додати вивід цих даних кудись на сторінку
                })
                .catch(error => console.error("Помилка завантаження API:", error));
        });
    </script>
