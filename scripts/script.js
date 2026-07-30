// ============================================================
// 1. НАЧАЛЬНЫЕ ДАННЫЕ
// ============================================================

// Показатели питомца (100 = максимум)
let hunger = 100;
let thirst = 100;

// Экономика
let coins = 0;
let clicks = 0;

// Инвентарь игрока (массив объектов)
let inventory = [];

// ID для инвентаря
let inventoryIdCounter = 0;

// Товары в магазине
const shopItems = [
    {
        id: 1,
        name: 'Мясо',
        emoji: '🥩',
        price: 50,
        hungerRestore: 30,
        thirstRestore: -5,
        effect: '+30 голода, -5 жажды'
    },
    {
        id: 2,
        name: 'Корм',
        emoji: '🍖',
        price: 30,
        hungerRestore: 20,
        thirstRestore: 0,
        effect: '+20 голода'
    },
    {
        id: 3,
        name: 'Вода',
        emoji: '💧',
        price: 20,
        hungerRestore: 0,
        thirstRestore: 25,
        effect: '+25 жажды'
    },
    {
        id: 4,
        name: 'Суп',
        emoji: '🍲',
        price: 40,
        hungerRestore: 25,
        thirstRestore: 15,
        effect: '+25 голода, +15 жажды'
    }
];

// ============================================================
// 2. ЗАГРУЗКА СОХРАНЕНИЙ
// ============================================================

function loadGame() {
    try {
        const saved = localStorage.getItem('tamagochi');
        if (saved) {
            const data = JSON.parse(saved);
            coins = data.coins || 0;
            clicks = data.clicks || 0;
            hunger = data.hunger || 100;
            thirst = data.thirst || 100;
            inventory = data.inventory || [];
            inventoryIdCounter = data.inventoryIdCounter || 0;
            
            // Обновляем интерфейс
            updateUI();
            renderInventory();
        }
    } catch (e) {
        console.log('Ошибка загрузки сохранения');
    }
}

function saveGame() {
    try {
        const data = {
            coins: coins,
            clicks: clicks,
            hunger: hunger,
            thirst: thirst,
            inventory: inventory,
            inventoryIdCounter: inventoryIdCounter
        };
        localStorage.setItem('tamagochi', JSON.stringify(data));
    } catch (e) {
        console.log('Ошибка сохранения');
    }
}

// ============================================================
// 3. ФУНКЦИИ ОБНОВЛЕНИЯ UI
// ============================================================

function updateUI() {
    // Обновляем монеты
    document.getElementById('coinsCount').textContent = coins;
    
    // Обновляем шкалы
    updateBars();
    
    // Обновляем инвентарь
    renderInventory();
}

function updateBars() {
    // Голод
    const hungerBar = document.getElementById('hungerBar');
    const hungerValue = document.getElementById('hungerValue');
    hunger = Math.max(0, Math.min(100, hunger));
    hungerBar.style.width = hunger + '%';
    hungerValue.textContent = Math.round(hunger);
    
    // Цвет шкалы в зависимости от значения
    if (hunger < 25) {
        hungerBar.style.background = 'linear-gradient(90deg, #ff4444, #ff6b6b)';
    } else if (hunger < 50) {
        hungerBar.style.background = 'linear-gradient(90deg, #ffd93d, #f9a825)';
    } else {
        hungerBar.style.background = 'linear-gradient(90deg, #6bcbff, #4caf50)';
    }
    
    // Жажда
    const thirstBar = document.getElementById('thirstBar');
    const thirstValue = document.getElementById('thirstValue');
    thirst = Math.max(0, Math.min(100, thirst));
    thirstBar.style.width = thirst + '%';
    thirstValue.textContent = Math.round(thirst);
    
    if (thirst < 25) {
        thirstBar.style.background = 'linear-gradient(90deg, #ff4444, #ff6b6b)';
    } else if (thirst < 50) {
        thirstBar.style.background = 'linear-gradient(90deg, #ffd93d, #f9a825)';
    } else {
        thirstBar.style.background = 'linear-gradient(90deg, #6bcbff, #4caf50)';
    }
}

// ============================================================
// 4. КЛИКЕР
// ============================================================

const cat = document.getElementById('cat_click');

cat.addEventListener('click', function(event) {
    // Прибавляем монету
    coins++;
    clicks++;
    
    // Эффект нажатия
    this.textContent = '😺';
    setTimeout(() => {
        this.textContent = '🐱';
    }, 200);
    
    // Фейерверк (одна фраза)
    createFirework(event);
    
    // Обновляем UI и сохраняем
    updateUI();
    saveGame();
});

// ============================================================
// 5. ФЕЙЕРВЕРК (из прошлого кода)
// ============================================================

const words = [
    'мур мяу', 'ещё!!', 'мяу!', 'пушистый',
    '😻', '🐾', 'мурлыка', 'кис-кис',
    'ого!', 'класс!', '🐈', 'ням-ням',
    'спать!', 'играть!', 'милаха', 'шшш',
    'топ-топ', 'мяу мяу', '💕', 'огонь!'
];

function createFirework(event) {
    const rect = cat.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const word = words[Math.floor(Math.random() * words.length)];
    
    const el = document.createElement('div');
    el.className = 'firework-word';
    el.textContent = word;

    const hue = Math.floor(Math.random() * 360);
    const sat = 70 + Math.floor(Math.random() * 30);
    const lig = 55 + Math.floor(Math.random() * 30);
    el.style.color = `hsl(${hue}, ${sat}%, ${lig}%)`;
    
    const size = 25 + Math.floor(Math.random() * 20);
    el.style.fontSize = size + 'px';

    const angleDeg = (Math.random() - 0.5) * 180;
    const angleRad = angleDeg * Math.PI / 180;
    const distance = 120 + Math.random() * 160;

    const dx = Math.sin(angleRad) * distance;
    const dy = -Math.cos(angleRad) * distance;

    el.style.left = centerX + 'px';
    el.style.top = centerY + 'px';
    el.style.opacity = '1';

    document.body.appendChild(el);

    requestAnimationFrame(() => {
        el.style.transition = `all ${0.7 + Math.random() * 0.5}s cubic-bezier(0.2, 0.8, 0.3, 1)`;
        el.style.left = (centerX + dx) + 'px';
        el.style.top = (centerY + dy) + 'px';
        el.style.transform = `rotate(${Math.random() * 720 - 360}deg) scale(${0.9 + Math.random() * 0.4})`;
        el.style.opacity = '1';
    });

    const delay = 1200 + Math.random() * 800;
    setTimeout(() => {
        el.style.transition = 'opacity 0.8s ease';
        el.style.opacity = '0';
        setTimeout(() => {
            if (el.parentNode) {
                el.parentNode.removeChild(el);
            }
        }, 900);
    }, delay);
}

// ============================================================
// 6. УМЕНЬШЕНИЕ ШКАЛ (каждую минуту -10)
// ============================================================

setInterval(() => {
    hunger = Math.max(0, hunger - 10);
    thirst = Math.max(0, thirst - 10);
    
    updateBars();
    saveGame();
    
    // Если голод или жажда = 0, кот грустный
    if (hunger <= 0 || thirst <= 0) {
        cat.textContent = '😿';
        setTimeout(() => {
            if (hunger > 0 && thirst > 0) {
                cat.textContent = '🐱';
            }
        }, 2000);
    }
}, 5000); // 60 000 мс = 1 минута

// ============================================================
// 7. МАГАЗИН
// ============================================================

const shopModal = document.getElementById('shopModal');
const shopGrid = document.getElementById('shopGrid');
const shopBtn = document.getElementById('shopBtn');
const closeShop = document.getElementById('closeShop');

// Открытие магазина
shopBtn.addEventListener('click', () => {
    renderShop();
    shopModal.classList.add('active');
    document.body.style.overflow = 'hidden';
});

// Закрытие магазина
closeShop.addEventListener('click', () => {
    shopModal.classList.remove('active');
    document.body.style.overflow = '';
});

// Закрытие по клику на оверлей
shopModal.addEventListener('click', (e) => {
    if (e.target === shopModal) {
        shopModal.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// Рендер магазина
function renderShop() {
    shopGrid.innerHTML = '';
    
    shopItems.forEach(item => {
        const card = document.createElement('div');
        card.className = 'item-card';
        
        // Проверяем, хватает ли монет
        const canBuy = coins >= item.price;
        
        card.innerHTML = `
            <div class="item-image">${item.emoji}</div>
            <div class="item-name">${item.name}</div>
            <div class="item-price">🪙 ${item.price}</div>
            <div class="item-effect">${item.effect}</div>
            <button class="item-btn buy" ${!canBuy ? 'disabled' : ''}>
                ${canBuy ? 'Купить' : 'Не хватает 🪙'}
            </button>
        `;
        
        const buyBtn = card.querySelector('.item-btn');
        buyBtn.addEventListener('click', () => {
            if (coins >= item.price) {
                // Списываем монеты
                coins -= item.price;
                
                // Добавляем в инвентарь
                inventory.push({
                    id: inventoryIdCounter++,
                    shopItemId: item.id,
                    name: item.name,
                    emoji: item.emoji,
                    hungerRestore: item.hungerRestore,
                    thirstRestore: item.thirstRestore
                });
                
                // Обновляем UI и сохраняем
                updateUI();
                saveGame();
                renderShop(); // Перерисовываем магазин
                renderInventory(); // Обновляем инвентарь
            }
        });
        
        shopGrid.appendChild(card);
    });
}

// ============================================================
// 8. ИНВЕНТАРЬ
// ============================================================

const inventoryModal = document.getElementById('inventoryModal');
const inventoryGrid = document.getElementById('inventoryGrid');
const inventoryBtn = document.getElementById('inventoryBtn');
const closeInventory = document.getElementById('closeInventory');

// Открытие инвентаря
inventoryBtn.addEventListener('click', () => {
    renderInventory();
    inventoryModal.classList.add('active');
    document.body.style.overflow = 'hidden';
});

// Закрытие инвентаря
closeInventory.addEventListener('click', () => {
    inventoryModal.classList.remove('active');
    document.body.style.overflow = '';
});

// Закрытие по клику на оверлей
inventoryModal.addEventListener('click', (e) => {
    if (e.target === inventoryModal) {
        inventoryModal.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// Рендер инвентаря
function renderInventory() {
    inventoryGrid.innerHTML = '';
    
    if (inventory.length === 0) {
        inventoryGrid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 40px; color: #795548; font-size: 1.2rem;">
                🎒 Инвентарь пуст. Купи что-нибудь в магазине!
            </div>
        `;
        return;
    }
    
    // Группируем по типу (чтобы показывать количество)
    const grouped = {};
    inventory.forEach(item => {
        const key = item.shopItemId;
        if (!grouped[key]) {
            grouped[key] = { ...item, count: 0, ids: [] };
        }
        grouped[key].count++;
        grouped[key].ids.push(item.id);
    });
    
    // Показываем каждый тип как одну карточку с количеством
    Object.values(grouped).forEach(item => {
        const card = document.createElement('div');
        card.className = 'item-card';
        
        // Определяем тип кнопки
        let btnText = 'Покормить';
        let btnClass = 'feed';
        if (item.hungerRestore === 0 && item.thirstRestore > 0) {
            btnText = 'Напоить';
            btnClass = 'drink';
        } else if (item.hungerRestore > 0 && item.thirstRestore > 0) {
            btnText = 'Покормить';
            btnClass = 'feed';
        }
        
        card.innerHTML = `
            <div class="item-image">${item.emoji}</div>
            <div class="item-name">${item.name}</div>
            <div style="font-size: 0.9rem; color: #795548;">× ${item.count}</div>
            <div class="item-effect">+${item.hungerRestore > 0 ? item.hungerRestore + ' голода ' : ''}${item.thirstRestore > 0 ? '+'+item.thirstRestore+' жажды' : ''}</div>
            <button class="item-btn ${btnClass}">${btnText}</button>
        `;
        
        const useBtn = card.querySelector('.item-btn');
        useBtn.addEventListener('click', () => {
            // Проверяем, есть ли такой предмет
            const index = inventory.findIndex(inv => inv.shopItemId === item.shopItemId);
            if (index !== -1) {
                // Применяем эффект
                hunger = Math.min(100, hunger + item.hungerRestore);
                thirst = Math.min(100, thirst + item.thirstRestore);
                
                // Удаляем один предмет
                inventory.splice(index, 1);
                
                // Обновляем
                updateUI();
                saveGame();
                renderInventory();
                
                // Анимация кота
                cat.textContent = '😋';
                setTimeout(() => {
                    cat.textContent = '🐱';
                }, 800);
            }
        });
        
        inventoryGrid.appendChild(card);
    });
}

// ============================================================
// 9. ИНИЦИАЛИЗАЦИЯ
// ============================================================

// Загружаем сохранение
loadGame();

// Первичный рендер
renderShop();
renderInventory();

console.log('🔥 Тамагочи загружен!');
console.log('🪙 Монет:', coins);
console.log('🎒 Предметов в инвентаре:', inventory.length);
console.log('🍖 Голод:', hunger);
console.log('💧 Жажда:', thirst);

// Секретные команды в консоль
console.log('--- СЕКРЕТНЫЕ КОМАНДЫ ---');
console.log('addCoins(100) - добавить монеты');
console.log('resetStats() - восстановить шкалы');
console.log('clearInventory() - очистить инвентарь');

// Для отладки
window.addCoins = function(amount) {
    coins += amount;
    updateUI();
    saveGame();
    renderShop();
    console.log(`➕ Добавлено ${amount} монет. Всего: ${coins}`);
};

window.resetStats = function() {
    hunger = 100;
    thirst = 100;
    updateBars();
    saveGame();
    console.log('🔄 Шкалы восстановлены!');
};

window.clearInventory = function() {
    inventory = [];
    renderInventory();
    saveGame();
    console.log('🧹 Инвентарь очищен!');
};