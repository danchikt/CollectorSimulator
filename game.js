// Основные данные игры
const gameData = {
    coins: 1000,
    level: 1,
    inventory: [],
    selectedCase: null,
    
    settings: {
        sound: true,
        vibration: true,
        darkTheme: false,
        autosave: true,
        language: 'ru'
    },
    
    earnStats: {
        totalEarned: 0,
        totalClicks: 0,
        streakDays: 0,
        lastDaily: null,
        lastAd: null,
        lastGame: null,
        lastPlayTime: Date.now(),
        offlineIncome: 0
    },
    
    playTime: 0, // в минутах
    clickCount: 0,
    
    // 45 предметов
    items: [
        // Обычные (rarity 1) - 15 предметов
        {id: 1, name: "Ржавый меч", rarity: 1, emoji: "⚔️", color: "#6c757d"},
        {id: 2, name: "Потёртый щит", rarity: 1, emoji: "🛡️", color: "#6c757d"},
        {id: 3, name: "Кожаный шлем", rarity: 1, emoji: "⛑️", color: "#6c757d"},
        {id: 4, name: "Простая палка", rarity: 1, emoji: "🏑", color: "#6c757d"},
        {id: 5, name: "Каменный топор", rarity: 1, emoji: "🪓", color: "#6c757d"},
        {id: 6, name: "Треснувший кувшин", rarity: 1, emoji: "🏺", color: "#6c757d"},
        {id: 7, name: "Факел", rarity: 1, emoji: "🔥", color: "#6c757d"},
        {id: 8, name: "Верёвка", rarity: 1, emoji: "🪢", color: "#6c757d"},
        {id: 9, name: "Кожаный плащ", rarity: 1, emoji: "🧥", color: "#6c757d"},
        {id: 10, name: "Железный ключ", rarity: 1, emoji: "🔑", color: "#6c757d"},
        {id: 11, name: "Свеча", rarity: 1, emoji: "🕯️", color: "#6c757d"},
        {id: 12, name: "Деревянная миска", rarity: 1, emoji: "🥣", color: "#6c757d"},
        {id: 13, name: "Кошелёк", rarity: 1, emoji: "👛", color: "#6c757d"},
        {id: 14, name: "Перо", rarity: 1, emoji: "🪶", color: "#6c757d"},
        {id: 15, name: "Карта сокровищ", rarity: 1, emoji: "🗺️", color: "#6c757d"},
        
        // Необычные (rarity 2) - 10 предметов
        {id: 16, name: "Охотничий лук", rarity: 2, emoji: "🏹", color: "#38b000"},
        {id: 17, name: "Магический жезл", rarity: 2, emoji: "🔮", color: "#38b000"},
        {id: 18, name: "Серебряный кинжал", rarity: 2, emoji: "🗡️", color: "#38b000"},
        {id: 19, name: "Целительное зелье", rarity: 2, emoji: "🧪", color: "#38b000"},
        {id: 20, name: "Подзорная труба", rarity: 2, emoji: "🔭", color: "#38b000"},
        {id: 21, name: "Маска разбойника", rarity: 2, emoji: "🎭", color: "#38b000"},
        {id: 22, name: "Кольчуга", rarity: 2, emoji: "⛓️", color: "#38b000"},
        {id: 23, name: "Свиток мудрости", rarity: 2, emoji: "📜", color: "#38b000"},
        {id: 24, name: "Часы с кукушкой", rarity: 2, emoji: "⏰", color: "#38b000"},
        {id: 25, name: "Золотой слиток", rarity: 2, emoji: "🪙", color: "#38b000"},
        
        // Редкие (rarity 3) - 8 предметов
        {id: 26, name: "Золотое кольцо", rarity: 3, emoji: "💍", color: "#0077b6"},
        {id: 27, name: "Огненный меч", rarity: 3, emoji: "🔥⚔️", color: "#0077b6"},
        {id: 28, name: "Ледяной посох", rarity: 3, emoji: "❄️", color: "#0077b6"},
        {id: 29, name: "Амулет здоровья", rarity: 3, emoji: "📿", color: "#0077b6"},
        {id: 30, name: "Кольцо невидимости", rarity: 3, emoji: "👁️", color: "#0077b6"},
        {id: 31, name: "Книга заклинаний", rarity: 3, emoji: "📖", color: "#0077b6"},
        {id: 32, name: "Медальон храбреца", rarity: 3, emoji: "🎖️", color: "#0077b6"},
        {id: 33, name: "Эликсир силы", rarity: 3, emoji: "🧴", color: "#0077b6"},
        
        // Эпические (rarity 4) - 6 предметов
        {id: 34, name: "Драконья чешуя", rarity: 4, emoji: "🐉", color: "#9d4edd"},
        {id: 35, name: "Корона короля", rarity: 4, emoji: "👑", color: "#9d4edd"},
        {id: 36, name: "Кристалл маны", rarity: 4, emoji: "💎", color: "#9d4edd"},
        {id: 37, name: "Арбалет охотника", rarity: 4, emoji: "🏹⚡", color: "#9d4edd"},
        {id: 38, name: "Плащ невидимости", rarity: 4, emoji: "👻", color: "#9d4edd"},
        {id: 39, name: "Глаз дракона", rarity: 4, emoji: "👁️‍🗨️", color: "#9d4edd"},
        
        // Легендарные (rarity 5) - 6 предметов
        {id: 40, name: "Крылья ангела", rarity: 5, emoji: "👼", color: "#ff9e00"},
        {id: 41, name: "Артефакт богов", rarity: 5, emoji: "✨", color: "#ff9e00"},
        {id: 42, name: "Феникс", rarity: 5, emoji: "🦅", color: "#ff9e00"},
        {id: 43, name: "Драконий меч", rarity: 5, emoji: "🐲⚔️", color: "#ff9e00"},
        {id: 44, name: "Сфера всевидения", rarity: 5, emoji: "🔮🌟", color: "#ff9e00"},
        {id: 45, name: "Сердце феникса", rarity: 5, emoji: "❤️🔥", color: "#ff9e00"}
    ],
    
    cases: [
        {
            id: 1,
            name: "Обычный сундук",
            price: 100,
            drops: Array(20).fill(1).concat(Array(10).fill(2), Array(5).fill(3))
        },
        {
            id: 2,
            name: "Редкий сундук",
            price: 500,
            drops: Array(10).fill(2).concat(Array(15).fill(3), Array(10).fill(4), Array(5).fill(5))
        },
        {
            id: 3,
            name: "Легендарный сундук",
            price: 2000,
            drops: Array(5).fill(3).concat(Array(15).fill(4), Array(20).fill(5))
        }
    ]
};

// Инициализация игры
function initGame() {
    loadGame();
    updateUI();
    showScreen('main');
    updateCollection();
    updateEarnStats();
    startPlayTimeCounter();
    calculateOfflineIncome();
    
    // Применяем сохранённые настройки
    document.getElementById('soundToggle').checked = gameData.settings.sound;
    document.getElementById('themeToggle').checked = gameData.settings.darkTheme;
    document.getElementById('autosaveToggle').checked = gameData.settings.autosave;
    document.getElementById('languageSelect').value = gameData.settings.language;
    
    if (gameData.settings.darkTheme) {
        document.body.classList.add('dark-theme');
    }
}

// Переключение экранов
function showScreen(screenName) {
    // Скрыть все экраны
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    
    // Показать нужный экран
    const screenElement = document.getElementById(screenName + 'Screen');
    if (screenElement) {
        screenElement.classList.add('active');
    }
    
    // Если переходим на главный, сбросить выбор кейса
    if (screenName === 'main') {
        gameData.selectedCase = null;
        updateOpenButton();
    }
    
    // Если переходим на экран заработка, обновить кулдауны
    if (screenName === 'earn') {
        updateCooldowns();
    }
}

// Выбор кейса
function selectCase(caseId) {
    // Убрать выделение со всех кейсов
    document.querySelectorAll('.case-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    // Выделить выбранный кейс
    const selectedCard = document.querySelector(`.case-card[data-case="${caseId}"]`);
    if (selectedCard) {
        selectedCard.classList.add('selected');
    }
    
    gameData.selectedCase = caseId;
    updateOpenButton();
}

// Обновление кнопки открытия
function updateOpenButton() {
    const openBtn = document.getElementById('openBtn');
    if (!gameData.selectedCase) {
        openBtn.innerHTML = '<i class="fas fa-lock"></i> Выберите кейс';
        openBtn.disabled = true;
        return;
    }
    
    const caseData = gameData.cases.find(c => c.id === gameData.selectedCase);
    if (!caseData) return;
    
    if (gameData.coins < caseData.price) {
        openBtn.innerHTML = `<i class="fas fa-exclamation-triangle"></i> Не хватает монет (${caseData.price})`;
        openBtn.disabled = true;
    } else {
        openBtn.innerHTML = `<i class="fas fa-key"></i> Открыть за ${caseData.price} <i class="fas fa-coins"></i>`;
        openBtn.disabled = false;
    }
}

// Открытие кейса
function openCase() {
    if (!gameData.selectedCase || gameData.coins < 0) return;
    
    const caseData = gameData.cases.find(c => c.id === gameData.selectedCase);
    if (!caseData) return;
    
    // Проверяем хватает ли денег
    if (gameData.coins < caseData.price) {
        showMessage('Не хватает монет!', 'error');
        return;
    }
    
    // Списать монеты
    gameData.coins -= caseData.price;
    
    // Выбрать случайный предмет из дропа кейса
    const randomDrop = caseData.drops[Math.floor(Math.random() * caseData.drops.length)];
    const wonItem = gameData.items.find(item => item.id === randomDrop);
    
    if (!wonItem) return;
    
    // Добавить в инвентарь (если еще нет)
    const isNew = !gameData.inventory.includes(wonItem.id);
    if (isNew) {
        gameData.inventory.push(wonItem.id);
    }
    
    // Показать результат
    showResult(wonItem, isNew);
    
    // Обновить UI
    updateUI();
    updateCollection();
    
    // Сохранить игру
    if (gameData.settings.autosave) {
        saveGame();
    }
    
    // Виброотклик
    if (gameData.settings.vibration && navigator.vibrate) {
        navigator.vibrate(isNew ? [100, 50, 100] : 100);
    }
}

// Показать результат открытия
function showResult(item, isNew) {
    const resultDiv = document.getElementById('result');
    const rarityNames = ['Обычный', 'Необычный', 'Редкий', 'Эпический', 'Легендарный'];
    
    resultDiv.innerHTML = `
        <div class="win-item" style="text-align: center;">
            <div style="font-size: 64px; margin-bottom: 15px; animation: pulse 1s infinite">${item.emoji}</div>
            <h3 style="color: ${item.color}; margin-bottom: 10px;">${item.name}</h3>
            <div class="item-rarity rarity-${item.rarity}" style="margin-bottom: 15px;">
                ${rarityNames[item.rarity - 1]}
            </div>
            ${isNew ? 
                '<div style="background: #4cc9f0; color: white; padding: 10px 20px; border-radius: 15px; display: inline-block; animation: pulse 1s infinite; font-weight: bold;">НОВЫЙ ПРЕДМЕТ!</div>' : 
                '<div style="color: #aaa; background: rgba(255,255,255,0.1); padding: 10px 20px; border-radius: 15px;">Уже есть в коллекции</div>'}
        </div>
    `;
}

// Обновление UI
function updateUI() {
    // Монеты
    document.getElementById('coins').textContent = gameData.coins;
    
    // Уровень
    const collected = gameData.inventory.length;
    if (collected >= 30) gameData.level = 5;
    else if (collected >= 20) gameData.level = 4;
    else if (collected >= 10) gameData.level = 3;
    else if (collected >= 5) gameData.level = 2;
    else gameData.level = 1;
    
    document.getElementById('level').textContent = gameData.level;
    
    // Прогресс коллекции
    const total = gameData.items.length;
    const progress = (collected / total) * 100;
    
    document.getElementById('collected').textContent = collected;
    document.getElementById('progressFill').style.width = progress + '%';
    
    // Время игры
    const hours = Math.floor(gameData.playTime / 60);
    const minutes = gameData.playTime % 60;
    document.getElementById('playTime').textContent = `${hours}ч ${minutes}м`;
    
    updateOpenButton();
}

// Обновление коллекции
function updateCollection() {
    const collectionGrid = document.getElementById('collectionGrid');
    collectionGrid.innerHTML = '';
    
    gameData.items.forEach(item => {
        const hasItem = gameData.inventory.includes(item.id);
        const rarityNames = ['Обычный', 'Необычный', 'Редкий', 'Эпический', 'Легендарный'];
        
        const itemDiv = document.createElement('div');
        itemDiv.className = `collection-item ${hasItem ? '' : 'locked'}`;
        itemDiv.innerHTML = `
            <div style="font-size: 36px; margin-bottom: 10px;">${item.emoji}</div>
            <div style="font-weight: bold; margin-bottom: 5px; font-size: 14px;">${item.name}</div>
            <div class="item-rarity rarity-${item.rarity}">
                ${rarityNames[item.rarity - 1]}
            </div>
            ${hasItem ? 
                '<div style="margin-top: 10px; color: #4cc9f0; font-size: 12px;"><i class="fas fa-check"></i> Есть</div>' : 
                '<div style="margin-top: 10px; color: #aaa; font-size: 12px;"><i class="fas fa-times"></i> Нет</div>'}
        `;
        
        collectionGrid.appendChild(itemDiv);
    });
}

// Функции заработка
function clickCoin() {
    const reward = 10;
    gameData.coins += reward;
    gameData.earnStats.totalEarned += reward;
    gameData.clickCount++;
    gameData.earnStats.totalClicks++;
    
    updateUI();
    updateEarnStats();
    
    // Анимация клика
    const clicker = event.target.closest('.earn-card');
    if (clicker) {
        clicker.style.transform = 'scale(0.95)';
        setTimeout(() => {
            clicker.style.transform = '';
        }, 100);
    }
    
    document.getElementById('clickCount').textContent = gameData.clickCount;
    
    // Звук клика
    if (gameData.settings.sound) {
        playSound('click');
    }
    
    saveGame();
}

function claimDailyBonus() {
    const now = Date.now();
    const lastDaily = gameData.earnStats.lastDaily;
    const dailyReward = 500;
    
    // Проверяем, прошло ли 24 часа
    if (lastDaily && (now - lastDaily) < 24 * 60 * 60 * 1000) {
        const hoursLeft = 24 - Math.floor((now - lastDaily) / (60 * 60 * 1000));
        showMessage(`Ежедневный бонус будет доступен через ${hoursLeft} часов`, 'warning');
        return;
    }
    
    gameData.coins += dailyReward;
    gameData.earnStats.totalEarned += dailyReward;
    gameData.earnStats.lastDaily = now;
    gameData.earnStats.streakDays++;
    
    updateUI();
    updateEarnStats();
    showMessage(`Получено ${dailyReward} монет! Серия: ${gameData.earnStats.streakDays} дней`, 'success');
    
    if (gameData.settings.sound) {
        playSound('reward');
    }
    
    saveGame();
}

function watchAd() {
    const now = Date.now();
    const lastAd = gameData.earnStats.lastAd;
    const adReward = 250;
    
    // Проверяем кулдаун (30 минут)
    if (lastAd && (now - lastAd) < 30 * 60 * 1000) {
        const minutesLeft = 30 - Math.floor((now - lastAd) / (60 * 1000));
        showMessage(`Видео будет доступно через ${minutesLeft} минут`, 'warning');
        return;
    }
    
    // Имитация просмотра рекламы
    showMessage("Просмотр рекламы...", 'info');
    
    setTimeout(() => {
        gameData.coins += adReward;
        gameData.earnStats.totalEarned += adReward;
        gameData.earnStats.lastAd = now;
        
        updateUI();
        updateEarnStats();
        showMessage(`Получено ${adReward} монет за просмотр рекламы!`, 'success');
        
        if (gameData.settings.sound) {
            playSound('reward');
        }
        
        saveGame();
    }, 2000);
}

function claimOfflineIncome() {
    const income = gameData.earnStats.offlineIncome;
    if (income <= 0) {
        showMessage("Оффлайн доход пока не накопился", 'info');
        return;
    }
    
    gameData.coins += income;
    gameData.earnStats.totalEarned += income;
    gameData.earnStats.offlineIncome = 0;
    
    updateUI();
    updateEarnStats();
    showMessage(`Получено ${income} монет оффлайн дохода!`, 'success');
    
    if (gameData.settings.sound) {
        playSound('coins');
    }
    
    saveGame();
}

function calculateOfflineIncome() {
    const now = Date.now();
    const lastPlay = gameData.earnStats.lastPlayTime;
    const minutesPassed = Math.floor((now - lastPlay) / (60 * 1000));
    
    // 10 монет в час = 0.166 монет в минуту
    const income = Math.floor(minutesPassed * 0.166 * gameData.level);
    
    if (income > 0) {
        gameData.earnStats.offlineIncome = income;
        document.getElementById('offlineReward').textContent = `Забрать: ${income} монет`;
    }
    
    gameData.earnStats.lastPlayTime = now;
}

function updateEarnStats() {
    document.getElementById('totalEarned').textContent = gameData.earnStats.totalEarned;
    document.getElementById('totalClicks').textContent = gameData.earnStats.totalClicks;
    document.getElementById('streakDays').textContent = gameData.earnStats.streakDays;
    document.getElementById('clickCount').textContent = gameData.clickCount;
    
    // Обновляем кулдауны
    updateCooldowns();
}

function updateCooldowns() {
    const now = Date.now();
    
    // Ежедневный бонус
    const dailyCooldown = document.getElementById('dailyCooldown');
    if (gameData.earnStats.lastDaily) {
        const hoursLeft = 24 - Math.floor((now - gameData.earnStats.lastDaily) / (60 * 60 * 1000));
        if (hoursLeft > 0) {
            dailyCooldown.textContent = `Доступно через ${hoursLeft}ч`;
            dailyCooldown.style.display = 'block';
        } else {
            dailyCooldown.style.display = 'none';
        }
    }
    
    // Реклама
    const adCooldown = document.getElementById('adCooldown');
    if (gameData.earnStats.lastAd) {
        const minutesLeft = 30 - Math.floor((now - gameData.earnStats.lastAd) / (60 * 1000));
        if (minutesLeft > 0) {
            adCooldown.textContent = `Доступно через ${minutesLeft}м`;
            adCooldown.style.display = 'block';
        } else {
            adCooldown.style.display = 'none';
        }
    }
}

// Настройки
function changeLanguage(lang) {
    gameData.settings.language = lang;
    showMessage(lang === 'ru' ? 'Язык изменён на русский' : 'Language changed to English', 'success');
    saveGame();
}

function toggleSound(enabled) {
    gameData.settings.sound = enabled;
    showMessage(enabled ? 'Звуки включены' : 'Звуки выключены', 'info');
    saveGame();
}

function toggleTheme(enabled) {
    gameData.settings.darkTheme = enabled;
    document.body.classList.toggle('dark-theme', enabled);
    showMessage(enabled ? 'Тёмная тема включена' : 'Тёмная тема выключена', 'info');
    saveGame();
}

function toggleAutosave(enabled) {
    gameData.settings.autosave = enabled;
    showMessage(enabled ? 'Авто-сохранение включено' : 'Авто-сохранение выключено', 'info');
    saveGame();
}

// Сброс игры
function resetGame() {
    if (confirm('Вы уверены? Весь прогресс будет удален!')) {
        localStorage.removeItem('collectorSimulatorSave');
        
        // Сброс данных
        gameData.coins = 1000;
        gameData.level = 1;
        gameData.inventory = [];
        gameData.selectedCase = null;
        gameData.playTime = 0;
        gameData.clickCount = 0;
        
        gameData.earnStats = {
            totalEarned: 0,
            totalClicks: 0,
            streakDays: 0,
            lastDaily: null,
            lastAd: null,
            lastGame: null,
            lastPlayTime: Date.now(),
            offlineIncome: 0
        };
        
        updateUI();
        updateCollection();
        updateEarnStats();
        showMessage('Игра сброшена!', 'success');
    }
}

// Экспорт сохранения
function exportSave() {
    const saveData = {
        coins: gameData.coins,
        level: gameData.level,
        inventory: gameData.inventory,
        settings: gameData.settings,
        earnStats: gameData.earnStats,
        playTime: gameData.playTime,
        clickCount: gameData.clickCount,
        version: '1.2.0'
    };
    
    const dataStr = JSON.stringify(saveData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = 'collector_save.json';
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    
    showMessage('Сохранение экспортировано!', 'success');
}

// Сохранение игры
function saveGame() {
    const saveData = {
        coins: gameData.coins,
        level: gameData.level,
        inventory: gameData.inventory,
        settings: gameData.settings,
        earnStats: gameData.earnStats,
        playTime: gameData.playTime,
        clickCount: gameData.clickCount,
        lastSave: Date.now(),
        version: '1.2.0'
    };
    
    localStorage.setItem('collectorSimulatorSave', JSON.stringify(saveData));
}

// Загрузка игры
function loadGame() {
    const saveData = localStorage.getItem('collectorSimulatorSave');
    
    if (saveData) {
        try {
            const saved = JSON.parse(saveData);
            
            // Проверяем версию сохранения
            if (saved.version === '1.2.0') {
                gameData.coins = saved.coins || 1000;
                gameData.level = saved.level || 1;
                gameData.inventory = saved.inventory || [];
                gameData.settings = saved.settings || gameData.settings;
                gameData.earnStats = saved.earnStats || gameData.earnStats;
                gameData.playTime = saved.playTime || 0;
                gameData.clickCount = saved.clickCount || 0;
                
                // Обновляем время последней игры
                if (saved.lastSave) {
                    const minutesPassed = Math.floor((Date.now() - saved.lastSave) / (60 * 1000));
                    gameData.playTime += minutesPassed;
                }
            }
        } catch (e) {
            console.error('Ошибка загрузки сохранения:', e);
        }
    }
}

// Вспомогательные функции
function showMessage(text, type) {
    // Создаем элемент сообщения
    const message = document.createElement('div');
    message.textContent = text;
    message.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        padding: 15px 25px;
        border-radius: 10px;
        color: white;
        font-weight: bold;
        z-index: 1000;
        animation: slideDown 0.3s ease-out;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
    `;
    
    // Цвет в зависимости от типа
    if (type === 'success') message.style.background = '#38b000';
    else if (type === 'error') message.style.background = '#ef233c';
    else if (type === 'warning') message.style.background = '#ff9e00';
    else message.style.background = '#4361ee';
    
    document.body.appendChild(message);
    
    // Удаляем через 3 секунды
    setTimeout(() => {
        message.style.animation = 'slideUp 0.3s ease-out';
        setTimeout(() => message.remove(), 300);
    }, 3000);
    
    // Добавляем CSS анимации
    if (!document.getElementById('messageAnimations')) {
        const style = document.createElement('style');
        style.id = 'messageAnimations';
        style.textContent = `
            @keyframes slideDown {
                from { transform: translateX(-50%) translateY(-100%); opacity: 0; }
                to { transform: translateX(-50%) translateY(0); opacity: 1; }
            }
            @keyframes slideUp {
                from { transform: translateX(-50%) translateY(0); opacity: 1; }
                to { transform: translateX(-50%) translateY(-100%); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
}

function playSound(type) {
    // Простая имитация звуков
    if (!gameData.settings.sound) return;
    
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        if (type === 'click') {
            oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
            gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
            oscillator.start();
            oscillator.stop(audioContext.currentTime + 0.1);
        } else if (type === 'coins') {
            oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime); // C5
            oscillator.frequency.setValueAtTime(659.25, audioContext.currentTime + 0.1); // E5
            oscillator.frequency.setValueAtTime(783.99, audioContext.currentTime + 0.2); // G5
            gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
            oscillator.start();
            oscillator.stop(audioContext.currentTime + 0.3);
        } else if (type === 'reward') {
            oscillator.frequency.setValueAtTime(1046.50, audioContext.currentTime); // C6
            oscillator.frequency.setValueAtTime(1318.51, audioContext.currentTime + 0.1); // E6
            gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
            oscillator.start();
            oscillator.stop(audioContext.currentTime + 0.2);
        }
    } catch (e) {
        // Аудио не поддерживается
    }
}

function startPlayTimeCounter() {
    setInterval(() => {
        gameData.playTime++;
        if (gameData.playTime % 60 === 0) { // Каждый час
            updateUI();
            if (gameData.settings.autosave) {
                saveGame();
            }
        }
    }, 60000); // Каждую минуту
}

// Запуск игры при загрузке страницы
window.onload = initGame;

// Экспорт функций для отладки
window.gameData = gameData;
window.resetGame = resetGame;
window.exportSave = exportSave;