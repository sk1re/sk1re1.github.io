(function () {
    const bg = document.getElementById('floatingBg');
    if (!bg) return;

   
    const emojis = ['❄️', '❅', '❆', '🎁', '❄️', '❅', '❆'];
    const count = 26;
    for (let i = 0; i < count; i++) {
        const span = document.createElement('span');
        span.className = 'falling-emoji';
        span.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        span.style.left = Math.random() * 100 + '%';
        span.style.animationDuration = (8 + Math.random() * 12) + 's';
        span.style.animationDelay = (Math.random() * 12) + 's';
        span.style.fontSize = (0.9 + Math.random() * 1.8) + 'rem';
        bg.appendChild(span);
    }

  
    for (let i = 0; i < 30; i++) {
        const star = document.createElement('span');
        star.className = 'twinkle-star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animationDuration = (2.5 + Math.random() * 4) + 's';
        star.style.animationDelay = (Math.random() * 5) + 's';
        const size = 1.5 + Math.random() * 2.5;
        star.style.width = size + 'px';
        star.style.height = size + 'px';
        bg.appendChild(star);
    }
})();