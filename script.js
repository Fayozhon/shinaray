document.addEventListener('DOMContentLoaded', () => {
    // 1. Generate floating stars background
    const starContainer = document.getElementById('star-container');
    const starCount = 100;

    for (let i = 0; i < starCount; i++) {
        createStar();
    }

    function createStar() {
        const star = document.createElement('div');
        star.classList.add('star');
        
        // Randomize size, position, and animation duration
        const size = Math.random() * 3 + 1; // 1px to 4px
        const posX = Math.random() * window.innerWidth;
        const posY = Math.random() * window.innerHeight;
        const duration = Math.random() * 5 + 3; // 3s to 8s
        const delay = Math.random() * 5;

        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.left = `${posX}px`;
        star.style.top = `${posY}px`;
        star.style.animationDuration = `${duration}s`;
        star.style.animationDelay = `${delay}s`;

        starContainer.appendChild(star);
    }

    // Handle window resize for stars
    window.addEventListener('resize', () => {
        starContainer.innerHTML = '';
        for (let i = 0; i < starCount; i++) {
            createStar();
        }
    });

    // 2. Scroll Reveal Animations using Intersection Observer
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                observer.unobserve(entry.target); // Stop observing once revealed
            }
        });
    }, observerOptions);

    const hiddenElements = document.querySelectorAll('.hidden');
    hiddenElements.forEach(el => observer.observe(el));

    // Reveal hero section immediately on load
    setTimeout(() => {
        document.querySelector('.hero .hidden').classList.add('show');
    }, 100);

    // 3. Date Button Interaction
    const yesBtn = document.getElementById('yes-btn');
    const noBtn = document.getElementById('no-btn');
    const emojis = ['✨', '💖', '🌟', '🎉', '✈️', '🇺🇿', '🥂'];

    const modalOverlay = document.getElementById('date-modal');

    // "Yes" button logic
    yesBtn.addEventListener('click', (e) => {
        // Create explosion of emojis
        for (let i = 0; i < 20; i++) {
            createFloatingEmoji(e.clientX, e.clientY);
        }
        
        // Small haptic feedback if supported
        if (navigator.vibrate) {
            navigator.vibrate(50);
        }

        // Show Modal after a short delay
        setTimeout(() => {
            modalOverlay.classList.add('active');
        }, 800);
    });

    // "No" button runaway logic
    const moveNoBtn = () => {
        if (!noBtn.classList.contains('moving')) {
            noBtn.classList.add('moving');
        }
        
        // Get window dimensions
        const winWidth = window.innerWidth;
        const winHeight = window.innerHeight;
        
        // Get button dimensions
        const btnRect = noBtn.getBoundingClientRect();
        
        // Calculate new random position within viewport
        const maxLeft = Math.max(0, winWidth - btnRect.width - 20);
        const maxTop = Math.max(0, winHeight - btnRect.height - 20);
        
        // Make sure it doesn't just jitter slightly, give it a good jump
        let newLeft = Math.random() * maxLeft;
        let newTop = Math.random() * maxTop;
        
        noBtn.style.left = `${newLeft}px`;
        noBtn.style.top = `${newTop}px`;
    };

    noBtn.addEventListener('mouseenter', moveNoBtn);
    noBtn.addEventListener('touchstart', (e) => {
        e.preventDefault(); // Prevent clicking on mobile before it moves
        moveNoBtn();
    });

    function createFloatingEmoji(x, y) {
        const emoji = document.createElement('div');
        emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        emoji.style.position = 'fixed';
        emoji.style.left = `${x}px`;
        emoji.style.top = `${y}px`;
        emoji.style.fontSize = `${Math.random() * 20 + 20}px`;
        emoji.style.pointerEvents = 'none';
        emoji.style.zIndex = '1000';
        emoji.style.transition = 'all 1s cubic-bezier(0.25, 1, 0.5, 1)';
        
        document.body.appendChild(emoji);

        // Random destination
        const destX = x + (Math.random() - 0.5) * 300;
        const destY = y - (Math.random() * 300 + 100);
        const rotation = Math.random() * 360;

        setTimeout(() => {
            emoji.style.transform = `translate(${destX - x}px, ${destY - y}px) rotate(${rotation}deg) scale(0)`;
            emoji.style.opacity = '0';
        }, 50);

        // Remove element after animation
        setTimeout(() => {
            emoji.remove();
        }, 1050);
    }

   // 4. Modal Choice Logic (Telegram Redirect)
const choiceBtns = document.querySelectorAll('.choice-btn');
choiceBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const text = btn.getAttribute('data-text');
        
        // Создаем ссылку на твой аккаунт с предустановленным текстом
        // Если нужно просто открыть профиль: https://t.me/Fayyozxon07
        const tgLink = `https://t.me/Fayyozxon07?text=${encodeURIComponent(text)}`;
        
        window.open(tgLink, '_blank'); // Откроет в новой вкладке
    });
});

    // 5. Countdown Timer (Target: July 1, 2026)
    const targetDate = new Date('July 1, 2026 00:00:00').getTime();
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    const updateTimer = () => {
        const now = new Date().getTime();
        const distance = targetDate - now;

        if (distance > 0) {
            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            daysEl.textContent = days < 10 ? '0' + days : days;
            hoursEl.textContent = hours < 10 ? '0' + hours : hours;
            minutesEl.textContent = minutes < 10 ? '0' + minutes : minutes;
            secondsEl.textContent = seconds < 10 ? '0' + seconds : seconds;
        } else {
            daysEl.textContent = '00';
            hoursEl.textContent = '00';
            minutesEl.textContent = '00';
            secondsEl.textContent = '00';
        }
    };
    
    setInterval(updateTimer, 1000);
    updateTimer();

    // 6. Music Player
    const musicBtn = document.getElementById('music-toggle');
    const bgMusic = document.getElementById('bg-music');
    let isPlaying = false;

    musicBtn.addEventListener('click', () => {
        if (isPlaying) {
            bgMusic.pause();
            musicBtn.textContent = '🎵 Включить музыку';
        } else {
            bgMusic.play();
            musicBtn.textContent = '⏸️ Пауза';
        }
        isPlaying = !isPlaying;
    });

    // 7. Secret Password
    const secretBtn = document.getElementById('secret-btn');
    const secretInput = document.getElementById('secret-input');
    const secretMessage = document.getElementById('secret-message');

    secretBtn.addEventListener('click', () => {
        const val = secretInput.value.trim().toLowerCase();
        if (val === 'звезды' || val === 'звёзды') {
            secretMessage.textContent = 'Ты нашла секрет! Звезды Telegram привели нас сюда 😉';
        } else if (val.length > 0) {
            secretMessage.textContent = 'Не угадала! Попробуй еще раз.';
            setTimeout(() => {
                if(secretMessage.textContent === 'Не угадала! Попробуй еще раз.') {
                    secretMessage.textContent = '';
                }
            }, 3000);
        }
    });
});
