// script.js — простая и надёжная версия

document.addEventListener('DOMContentLoaded', function() {
    console.log('Скрипт загружен!');
    
    // Получаем элементы
    const sendBtn = document.getElementById('sendBtn');
    const userInput = document.getElementById('userInput');
    const messagesContainer = document.getElementById('messagesContainer');
    const typingIndicator = document.getElementById('typingIndicator');
    const clearChatBtn = document.getElementById('clearChatBtn');
    const themeToggle = document.getElementById('themeToggle');
    
    // Проверяем, найдены ли кнопки
    if (!sendBtn) {
        console.error('Кнопка отправки не найдена!');
        return;
    }
    
    if (!userInput) {
        console.error('Поле ввода не найдено!');
        return;
    }
    
    console.log('Все элементы найдены, настраиваю обработчики...');
    
    // Функция генерации ответа
    function getBotReply(userMessage) {
        const msg = userMessage.toLowerCase().trim();
        
        const replies = {
            'привет': 'Приветствую, исследователь! 👋 Рад видеть вас!',
            'как дела': 'У меня всё отлично! А у вас?',
            'физика': 'Физика прекрасна! Знаете ли вы, что время замедляется near black holes?',
            'ии': 'Искусственный интеллект — моя стихия! Я обучался на миллионах диалогов.',
            'спасибо': 'Всегда пожалуйста! Рад помочь 😊',
            'пока': 'До свидания! Возвращайтесь с новыми вопросами!'
        };
        
        for (let key in replies) {
            if (msg.includes(key)) {
                return replies[key];
            }
        }
        
        const defaultReplies = [
            `Интересно! Вы написали: "${userMessage.slice(0, 50)}". Расскажите подробнее?`,
            `Отличный вопрос! Мои алгоритмы думают над ответом... 🤔`,
            `Я, Энштейн67, анализирую ваше сообщение. Давайте обсудим эту тему глубже!`,
            `Ваше сообщение активировало квантовые синапсы. Продолжайте в том же духе! ✨`
        ];
        
        return defaultReplies[Math.floor(Math.random() * defaultReplies.length)];
    }
    
    // Функция добавления сообщения
    function addMessage(text, isUser) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message-row ${isUser ? 'user-message' : ''}`;
        
        if (!isUser) {
            const avatar = document.createElement('div');
            avatar.className = 'bot-avatar';
            avatar.innerHTML = '<i class="fas fa-robot"></i>';
            messageDiv.appendChild(avatar);
        }
        
        const bubble = document.createElement('div');
        bubble.className = `message-bubble ${isUser ? 'user-bubble' : 'bot-bubble'}`;
        bubble.innerHTML = `<p>${escapeHtml(text)}</p>`;
        messageDiv.appendChild(bubble);
        
        messagesContainer.appendChild(messageDiv);
        scrollToBottom();
    }
    
    function escapeHtml(str) {
        return str.replace(/[&<>]/g, function(m) {
            if (m === '&') return '&amp;';
            if (m === '<') return '&lt;';
            if (m === '>') return '&gt;';
            return m;
        });
    }
    
    function scrollToBottom() {
        const chatMain = document.querySelector('.chat-main');
        if (chatMain) {
            chatMain.scrollTop = chatMain.scrollHeight;
        }
    }
    
    function showTyping() {
        if (typingIndicator) {
            typingIndicator.classList.remove('hidden');
            scrollToBottom();
        }
    }
    
    function hideTyping() {
        if (typingIndicator) {
            typingIndicator.classList.add('hidden');
        }
    }
    
    // ГЛАВНАЯ ФУНКЦИЯ ОТПРАВКИ
    function sendMessage() {
        console.log('sendMessage вызвана!');
        const message = userInput.value.trim();
        console.log('Сообщение:', message);
        
        if (message === '') {
            console.log('Сообщение пустое, отправка отменена');
            return;
        }
        
        // Добавляем сообщение пользователя
        addMessage(message, true);
        
        // Очищаем поле ввода
        userInput.value = '';
        userInput.style.height = 'auto';
        
        // Показываем индикатор печати
        showTyping();
        
        // Имитируем задержку ответа
        setTimeout(() => {
            const reply = getBotReply(message);
            hideTyping();
            addMessage(reply, false);
        }, 800);
    }
    
    // Очистка чата
    function clearChat() {
        console.log('Очистка чата');
        messagesContainer.innerHTML = '';
        const welcomeDiv = document.createElement('div');
        welcomeDiv.className = 'welcome-message';
        welcomeDiv.innerHTML = `
            <div class="bot-avatar"><i class="fas fa-robot"></i></div>
            <div class="message-bubble bot-bubble">
                Приветствую, исследователь! 👋 Я <strong>Энштейн67</strong> — квантовая нейросеть. Задавай любые вопросы!
            </div>
        `;
        messagesContainer.appendChild(welcomeDiv);
        scrollToBottom();
    }
    
    // Переключение темы
    function toggleTheme() {
        const body = document.body;
        const icon = themeToggle.querySelector('i');
        
        if (body.classList.contains('light-theme')) {
            body.classList.remove('light-theme');
            icon.className = 'fas fa-moon';
            localStorage.setItem('theme', 'dark');
        } else {
            body.classList.add('light-theme');
            icon.className = 'fas fa-sun';
            localStorage.setItem('theme', 'light');
        }
    }
    
    function loadTheme() {
        const savedTheme = localStorage.getItem('theme');
        const icon = themeToggle.querySelector('i');
        if (savedTheme === 'light') {
            document.body.classList.add('light-theme');
            icon.className = 'fas fa-sun';
        } else {
            icon.className = 'fas fa-moon';
        }
    }
    
    // Авто-расширение textarea
    function autoResize() {
        this.style.height = 'auto';
        this.style.height = Math.min(this.scrollHeight, 120) + 'px';
    }
    
    // Обработка Enter
    function handleKeyDown(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    }
    
    // НАЗНАЧАЕМ ОБРАБОТЧИКИ
    sendBtn.onclick = function(e) {
        console.log('Кнопка нажата!');
        e.preventDefault();
        sendMessage();
    };
    
    clearChatBtn.onclick = function() {
        clearChat();
    };
    
    themeToggle.onclick = function() {
        toggleTheme();
    };
    
    userInput.onkeydown = handleKeyDown;
    userInput.oninput = autoResize;
    
    // Загружаем тему
    loadTheme();
    
    // Фокус на поле ввода
    userInput.focus();
    
    console.log('Все обработчики назначены, чат готов к работе!');
});
