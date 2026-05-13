<div class="main-background"></div>

    <div id="app" class="shop-container" v-cloak>

        <!-- Login Modal -->
        <div class="modal-overlay" v-if="showLoginModal">
            <div class="auth-modal">
                <h2>Оформлення замовлення</h2>
                <p>Будь ласка, вкажіть ваші дані для підтвердження.</p>
                <div class="form-group">
                    <label>Ваше ім'я:</label>
                    <input type="text" v-model="tempName" placeholder="Наприклад, Олександр">
                </div>
                <div class="form-group">
                    <label>Ваше прізвище:</label>
                    <input type="text" v-model="tempLastName" placeholder="Наприклад, Шевченко">
                </div>
                <div class="form-group">
                    <label>Ваше авто:</label>
                    <select v-model="tempCar">
                        <option v-for="car in availableCars" :key="car" :value="car">{{ car }}</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Оберіть валюту:</label>
                    <select v-model="tempCurrency">
                        <option v-for="currency in currencies" :key="currency" :value="currency">{{ currency }}</option>
                    </select>
                </div>
                <button class="btn-primary" @click="saveProfile">Підтвердити</button>
            </div>
        </div>

        <!-- Product Details Modal -->
        <div class="modal-overlay" v-if="selectedProduct" @click.self="closeProductDetails">
            <div class="product-modal">
                <button class="close-btn modal-close" @click="closeProductDetails">&times;</button>
                <div class="product-modal-content">
                    <div class="product-modal-image">
                        <img :src="selectedProduct.image" :alt="selectedProduct.name">
                    </div>
                    <div class="product-modal-info">
                        <span class="car-tag">{{ selectedProduct.carModel }}</span>
                        <h2>{{ selectedProduct.name }}</h2>
                        <p class="price-large">{{ formatPrice(selectedProduct.price) }}</p>
                        <div class="product-modal-desc">
                            <p>{{ selectedProduct.description }}</p>
                            <ul>
                                <li><strong>Виробник:</strong> Преміум</li>
                                <li><strong>Сумісність:</strong> {{ selectedProduct.carModel }}</li>
                                <li><strong>Наявність:</strong> На складі</li>
                            </ul>
                        </div>
                        <button class="btn-checkout" @click="addToCart(selectedProduct)">Додати в кошик</button>
                    </div>
                </div>
            </div>
        </div>

        <header class="shop-header">
            <div class="header-content">
                <h1>Магазин Тюнінгу</h1>
                <p>Ексклюзивні деталі для вашого авто</p>
            </div>

            <div class="header-right">
                <div class="user-profile" v-if="isLoggedIn">
                    <div class="user-info">
                        <span class="user-name">Привіт, {{ userName }} {{ userLastName }}</span>
                        <span class="user-car-label">Авто: {{ userCar }}</span>
                    </div>
                    <button class="btn-logout" @click="logout" title="Змінити профіль">🚪</button>
                </div>

                <div class="header-actions">
                    <select v-model="currentCurrency" class="currency-selector">
                        <option v-for="currency in currencies" :key="currency" :value="currency">{{ currency }}</option>
                    </select>
                    <div class="cart-icon" @click="toggleCart">
                        Кошик
                        <span class="cart-badge" v-if="totalItems > 0">{{ totalItems }}</span>
                    </div>
                </div>
            </div>
        </header>

        <a href="?page=home" class="back-to-menu-top">На головну</a>

        <main class="shop-main">
            <div class="catalog-filters">
                <label>Фільтр по авто:</label>
                <select v-model="selectedCarFilter" class="currency-selector">
                    <option value="Всі">Всі деталі</option>
                    <option v-for="car in availableCars" :key="car" :value="car">{{ car }}</option>
                </select>
            </div>

            <section class="catalog-section">
                <div class="catalog-grid" v-if="filteredProducts.length > 0">
                    <div class="product-card" v-for="product in filteredProducts" :key="product.id">
                        <div class="product-image" @click="openProductDetails(product)" style="cursor: pointer;">
                            <img :src="product.image" :alt="product.name">
                            <span class="car-badge">{{ product.carModel }}</span>
                        </div>
                        <div class="product-info">
                            <h3 class="product-name" @click="openProductDetails(product)" style="cursor: pointer;">{{
                                product.name }}</h3>
                            <p class="product-desc">{{ product.description }}</p>
                            <div class="product-bottom">
                                <span class="product-price">{{ formatPrice(product.price) }}</span>
                                <button class="btn-add" @click="addToCart(product)">
                                    Додати
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="empty-catalog" v-else>
                    <p>На жаль, специфічних деталей для {{ selectedCarFilter }} поки немає. Оберіть інше авто або "Всі
                        деталі".</p>
                </div>
            </section>
        </main>

        <div class="cart-overlay" :class="{ active: isCartOpen }" @click="toggleCart"></div>
        <aside class="cart-sidebar" :class="{ active: isCartOpen }">
            <div class="cart-header">
                <h2>Ваш кошик</h2>
                <button class="close-btn" @click="toggleCart">&times;</button>
            </div>

            <div class="cart-items" v-if="cart.length > 0">
                <div class="cart-item" v-for="(item, index) in cart" :key="item.id">
                    <img :src="item.image" :alt="item.name" class="cart-item-image">
                    <div class="cart-item-details">
                        <h4>{{ item.name }}</h4>
                        <p class="cart-item-price">{{ formatPrice(item.price) }}</p>
                        <div class="quantity-controls">
                            <button @click="decreaseQuantity(index)">-</button>
                            <span>{{ item.quantity }}</span>
                            <button @click="increaseQuantity(index)">+</button>
                        </div>
                    </div>
                    <button class="remove-btn" @click="removeFromCart(index)">🗑</button>
                </div>
            </div>

            <div class="cart-empty" v-else>
                <p>Ваш кошик порожній.</p>
            </div>

            <div class="cart-footer" v-if="cart.length > 0">
                <div class="cart-total">
                    <span>Загалом:</span>
                    <span>{{ formatPrice(totalPrice) }}</span>
                </div>
                <button class="btn-checkout" @click="checkout">Оформити замовлення</button>
            </div>
        </aside>
    </div>

    <script src="js/shop.js"></script>

