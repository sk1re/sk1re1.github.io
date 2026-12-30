(function () {
    const gift = document.getElementById('giftWrap');
    const bow = document.getElementById('wrapBow');
    const scratchArea = document.getElementById('scratchArea');
    const canvas = document.getElementById('scratchCanvas');
    const prompt = document.getElementById('scratchPrompt');
    const nextBtn = document.getElementById('nextBtn');

    if (!gift || !bow || !canvas) return;

    let bowUntied = false;
    let wrapOpened = false;
    let scratchReady = false;
    let scratchDone = false;
    let drawing = false;
    let lastPoint = null;
    let scratchCount = 0;

    bow.addEventListener('click', (e) => {
        e.stopPropagation();
        if (bowUntied) return;
        bowUntied = true;

        bow.classList.add('untied');
        gift.classList.add('bow-untied');

        setTimeout(() => {
            if (prompt) {
                prompt.textContent = 'нажми на коробку';
                prompt.classList.remove('gone');
            }
            gift.addEventListener('click', openWrap, { once: true });
        }, 500);
    });

    function openWrap() {
        if (wrapOpened) return;
        wrapOpened = true;

        gift.classList.add('opening');
        setTimeout(() => {
            gift.classList.add('gone');
            scratchArea.style.display = 'flex';
            setupScratch();
        }, 700);
    }

    function setupScratch() {
        const rect = canvas.getBoundingClientRect();
        const dpr = window.devicePixelRatio || 1;
        canvas.width = Math.round(rect.width * dpr);
        canvas.height = Math.round(rect.height * dpr);

        const ctx = canvas.getContext('2d');
        ctx.scale(dpr, dpr);

        const w = rect.width;
        const h = rect.height;

        // «снежное» покрытие
        const grad = ctx.createLinearGradient(0, 0, w, h);
        grad.addColorStop(0, '#e8f2ff');
        grad.addColorStop(0.5, '#cfe3ff');
        grad.addColorStop(1, '#b6d2fb');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        // «снежинки» 
        for (let i = 0; i < 60; i++) {
            const r = 1 + Math.random() * 2.5;
            ctx.fillStyle = `rgba(255,255,255,${0.5 + Math.random() * 0.4})`;
            ctx.beginPath();
            ctx.arc(Math.random() * w, Math.random() * h, r, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.globalCompositeOperation = 'destination-out';
        scratchReady = true;

        if (prompt) {
            prompt.textContent = 'сотри снег пальцем';
            prompt.classList.remove('gone');
        }

        canvas.addEventListener('pointerdown', onDown);
        canvas.addEventListener('pointermove', onMove);
        canvas.addEventListener('pointerup', onUp);
        canvas.addEventListener('pointercancel', onUp);
        canvas.addEventListener('pointerleave', onUp);
    }

    function getPos(e) {
        const rect = canvas.getBoundingClientRect();
        return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    }

    function onDown(e) {
        if (!scratchReady || scratchDone) return;
        drawing = true;
        canvas.setPointerCapture(e.pointerId);
        lastPoint = getPos(e);
        scratchAt(lastPoint.x, lastPoint.y, 26);
        e.preventDefault();
    }

    function onMove(e) {
        if (!drawing || scratchDone) return;
        const p = getPos(e);
        if (lastPoint) {
            const dx = p.x - lastPoint.x;
            const dy = p.y - lastPoint.y;
            const dist = Math.hypot(dx, dy);
            const steps = Math.max(1, Math.floor(dist / 12));
            for (let i = 0; i <= steps; i++) {
                const t = i / steps;
                scratchAt(lastPoint.x + dx * t, lastPoint.y + dy * t, 28);
            }
        }
        lastPoint = p;
        e.preventDefault();
    }

    function onUp(e) {
        if (!drawing) return;
        drawing = false;
        lastPoint = null;
        try { canvas.releasePointerCapture(e.pointerId); } catch (_) {}
    }

    function scratchAt(x, y, radius) {
        const ctx = canvas.getContext('2d');
        const dpr = window.devicePixelRatio || 1;
        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.globalCompositeOperation = 'destination-out';
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        scratchCount++;
        if (scratchCount % 6 === 0) checkProgress();
    }

    function checkProgress() {
        if (scratchDone) return;
        const ctx = canvas.getContext('2d');
        const img = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
        let cleared = 0, total = 0;
        for (let i = 3; i < img.length; i += 4 * 16) {
            total++;
            if (img[i] < 128) cleared++;
        }
        if (cleared / total > 0.55) finishScratch();
    }

    function finishScratch() {
        scratchDone = true;
        if (prompt) prompt.classList.add('gone');

        const ctx = canvas.getContext('2d');
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.globalCompositeOperation = 'destination-out';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.restore();

        canvas.style.pointerEvents = 'none';
        canvas.style.transition = 'opacity 0.6s';
        canvas.style.opacity = '0';

        setTimeout(() => {
            if (nextBtn) {
                nextBtn.style.opacity = '1';
                nextBtn.style.pointerEvents = 'auto';
            }
        }, 400);
    }
})();