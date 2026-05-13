const { createApp, ref, computed, watch, onMounted } = Vue;

createApp({
    setup() {
        const availableCars = [
            "Універсальні",
            "BMW E34",
            "BMW E39",
            "Mercedes W140",
            "Ford Mustang Shelby",
            "Nissan GT-R",
            "Dodge Charger 1969"
        ];

        const products = ref([
            // Універсальні деталі
            {
                id: 1,
                name: "Спортивне кермо Momo",
                description: "Універсальне спортивне шкіряне кермо. В комплекті адаптер для установки.",
                price: 250,
                carModel: "Універсальні",
                image: "images/steering_wheel.png"
            },
            {
                id: 2,
                name: "Комплект універсальних килимків",
                description: "Високоякісні текстильні килимки з логотипом вашого авто. Захищають від бруду та вологи.",
                price: 80,
                carModel: "Універсальні",
                image: "images/car_mats.png"
            },
            
            // BMW E34
            {
                id: 3,
                name: "Легкосплавні диски BBS Style 5",
                description: "Класичний дизайн павутинка для BMW E34. Діаметр 17 дюймів, оригінал.",
                price: 1200,
                carModel: "BMW E34",
                image: "images/bbs_wheels.png"
            },
            {
                id: 4,
                name: "Аеродинамічний обвіс M-Technic",
                description: "Оригінальний стиль M для вашого BMW E34. Передній і задній бампери, пороги.",
                price: 1500,
                carModel: "BMW E34",
                image: "images/m_technic_bumper.png"
            },
            {
                id: 5,
                name: "Спортивна підвіска Bilstein B12",
                description: "Комплект спортивних амортизаторів та пружин із заниженням для BMW E34.",
                price: 850,
                carModel: "BMW E34",
                image: "images/bilstein_suspension.png"
            },

            // Nissan GT-R
            {
                id: 6,
                name: "Вихлопна система Nismo Titan",
                description: "Повністю титанова вихлопна система для Nissan GT-R. Збільшує потужність та додає агресивного звуку.",
                price: 3200,
                carModel: "Nissan GT-R",
                image: "images/nismo_exhaust.png"
            },
            {
                id: 7,
                name: "Карбоновий спойлер Nismo",
                description: "Легкий та функціональний спойлер, який створює додаткову притискну силу.",
                price: 1800,
                carModel: "Nissan GT-R",
                image: "images/carbon_spoiler.png"
            },

            // Ford Mustang Shelby
            {
                id: 8,
                name: "Компресор Whipple Supercharger",
                description: "Додайте +200 к.с. до вашого Mustang Shelby. Повний інсталяційний комплект.",
                price: 6500,
                carModel: "Ford Mustang Shelby",
                image: "images/supercharger.png"
            },
            
            // Dodge Charger 1969
            {
                id: 9,
                name: "Класичний карбюратор Holley",
                description: "Оригінальний карбюратор Holley 4-barrel для відновлення класичного V8.",
                price: 550,
                carModel: "Dodge Charger 1969",
                image: "images/holley_carburetor.png"
            },
            
            // BMW E39
            {
                id: 10,
                name: "Оптика Hella Angel Eyes",
                description: "Оригінальні фари Hella з 'ангельськими очками' для BMW E39. Оновлюють вигляд авто.",
                price: 650,
                carModel: "BMW E39",
                image: "images/e39_headlights.png"
            },
            {
                id: 11,
                name: "М-пакет передній бампер",
                description: "Спортивний передній бампер у стилі M5 для BMW E39. Комплектується протитуманними фарами.",
                price: 450,
                carModel: "BMW E39",
                image: "images/e39_bumper.png"
            },
            {
                id: 12,
                name: "Мультимедійна система Android",
                description: "Велика сенсорна навігація на базі Android, спеціально розроблена під панель BMW E39.",
                price: 350,
                carModel: "BMW E39",
                image: "images/e39_radio.png"
            },
            
            // Mercedes W140
            {
                id: 13,
                name: "Ковані диски AMG Monoblock",
                description: "Легендарні диски AMG для класичного Mercedes. Ідеально підкреслюють статус W140.",
                price: 2200,
                carModel: "Mercedes W140",
                image: "images/w140_wheels.png"
            },
            {
                id: 14,
                name: "Решітка радіатора S600",
                description: "Хромована решітка радіатора від топової версії S600. Надає максимальної солідності.",
                price: 300,
                carModel: "Mercedes W140",
                image: "images/w140_grill.png"
            },
            
            // Ford Mustang Shelby
            {
                id: 15,
                name: "Карбоновий капот Super Snake",
                description: "Легкий та агресивний капот з великим повітрозабірником для охолодження потужного V8.",
                price: 1500,
                carModel: "Ford Mustang Shelby",
                image: "images/mustang_hood.png"
            },
            
            // Dodge Charger 1969
            {
                id: 16,
                name: "Вихлопна система Flowmaster",
                description: "Справжній американський гуркіт V8. Повна вихлопна магістраль для Dodge Charger.",
                price: 1100,
                carModel: "Dodge Charger 1969",
                image: "images/charger_exhaust.png"
            }
        ]);

        const userName = ref("");
        const userLastName = ref("");
        const userCar = ref("Універсальні");
        const isLoggedIn = ref(false);
        const showLoginModal = ref(false);

        const tempName = ref("");
        const tempLastName = ref("");
        const tempCar = ref("Універсальні");
        const tempCurrency = ref('USD');

        const selectedCarFilter = ref("Всі");
        const isPendingCheckout = ref(false);

        const cart = ref([]);
        const isCartOpen = ref(false);
        
        const selectedProduct = ref(null);

        const exchangeRates = {
            USD: 1,
            EUR: 0.93,
            UAH: 39.50,
            GBP: 0.80,
            JPY: 155.0,
            PLN: 4.02,
            CAD: 1.37
        };

        const currencySymbols = {
            USD: '$',
            EUR: '€',
            UAH: '₴',
            GBP: '£',
            JPY: '¥',
            PLN: 'zł',
            CAD: 'C$'
        };

        const currentCurrency = ref('USD');

        onMounted(() => {
            // Load user data
            const savedUser = localStorage.getItem('tuningShopUser');
            if (savedUser) {
                const parsedUser = JSON.parse(savedUser);
                userName.value = parsedUser.name;
                userLastName.value = parsedUser.lastName || "";
                userCar.value = parsedUser.car;
                isLoggedIn.value = true;
            }

            // Load cart
            const savedCart = localStorage.getItem('tuningShopCart');
            if (savedCart) {
                try {
                    cart.value = JSON.parse(savedCart);
                } catch (e) {
                    console.error("Error parsing cart from local storage", e);
                }
            }
            
            // Load currency
            const savedCurrency = localStorage.getItem('tuningShopCurrency');
            if (savedCurrency && exchangeRates[savedCurrency]) {
                currentCurrency.value = savedCurrency;
                tempCurrency.value = savedCurrency;
            }
        });

        watch(cart, (newCart) => {
            localStorage.setItem('tuningShopCart', JSON.stringify(newCart));
        }, { deep: true });

        watch(currentCurrency, (newCurrency) => {
            localStorage.setItem('tuningShopCurrency', newCurrency);
        });

        const saveProfile = () => {
            if (!tempName.value.trim() || !tempLastName.value.trim()) {
                alert("Будь ласка, введіть своє ім'я та прізвище.");
                return;
            }
            userName.value = tempName.value;
            userLastName.value = tempLastName.value;
            userCar.value = tempCar.value;
            currentCurrency.value = tempCurrency.value;
            isLoggedIn.value = true;
            showLoginModal.value = false;
            
            localStorage.setItem('tuningShopUser', JSON.stringify({
                name: userName.value,
                lastName: userLastName.value,
                car: userCar.value
            }));

            if (isPendingCheckout.value) {
                completeOrder();
            }
        };

        const logout = () => {
            userName.value = "";
            userLastName.value = "";
            userCar.value = "Універсальні";
            isLoggedIn.value = false;
            localStorage.removeItem('tuningShopUser');
            tempName.value = "";
            tempLastName.value = "";
            tempCar.value = "Універсальні";
            tempCurrency.value = currentCurrency.value;
            showLoginModal.value = false;
            isPendingCheckout.value = false;
        };

        const filteredProducts = computed(() => {
            if (selectedCarFilter.value === "Всі") {
                return products.value;
            }
            return products.value.filter(p => p.carModel === "Універсальні" || p.carModel === selectedCarFilter.value);
        });

        const formatPrice = (priceInUSD) => {
            const rate = exchangeRates[currentCurrency.value];
            const converted = priceInUSD * rate;
            const symbol = currencySymbols[currentCurrency.value];
            
            if (currentCurrency.value === 'UAH' || currentCurrency.value === 'JPY') {
                return `${Math.round(converted)} ${symbol}`;
            }
            return `${symbol}${converted.toFixed(2)}`;
        };

        const toggleCart = () => {
            isCartOpen.value = !isCartOpen.value;
        };

        const openProductDetails = (product) => {
            selectedProduct.value = product;
        };
        
        const closeProductDetails = () => {
            selectedProduct.value = null;
        };

        const addToCart = (product) => {
            const existingItem = cart.value.find(item => item.id === product.id);
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.value.push({
                    ...product,
                    quantity: 1
                });
            }
            isCartOpen.value = true;
            closeProductDetails();
        };

        const removeFromCart = (index) => {
            cart.value.splice(index, 1);
        };

        const increaseQuantity = (index) => {
            cart.value[index].quantity += 1;
        };

        const decreaseQuantity = (index) => {
            if (cart.value[index].quantity > 1) {
                cart.value[index].quantity -= 1;
            } else {
                removeFromCart(index);
            }
        };

        const checkout = () => {
            if (cart.value.length === 0) return;
            if (!isLoggedIn.value) {
                showLoginModal.value = true;
                isPendingCheckout.value = true;
                return;
            }
            completeOrder();
        };

        const completeOrder = () => {
            alert(`Дякуємо за замовлення на суму ${formatPrice(totalPrice.value)}, ${userName.value} ${userLastName.value}!\nВаше авто: ${userCar.value}.\nЗ вами зв'яжеться менеджер.`);
            cart.value = [];
            isCartOpen.value = false;
            isPendingCheckout.value = false;
        };

        const totalPrice = computed(() => {
            return cart.value.reduce((total, item) => total + (item.price * item.quantity), 0);
        });

        const totalItems = computed(() => {
            return cart.value.reduce((total, item) => total + item.quantity, 0);
        });

        return {
            availableCars,
            userName,
            userLastName,
            userCar,
            isLoggedIn,
            showLoginModal,
            tempName,
            tempLastName,
            tempCar,
            tempCurrency,
            selectedCarFilter,
            saveProfile,
            logout,
            filteredProducts,
            cart,
            isCartOpen,
            toggleCart,
            addToCart,
            removeFromCart,
            increaseQuantity,
            decreaseQuantity,
            checkout,
            totalPrice,
            totalItems,
            currentCurrency,
            formatPrice,
            currencies: Object.keys(exchangeRates),
            selectedProduct,
            openProductDetails,
            closeProductDetails
        };
    }
}).mount('#app');
