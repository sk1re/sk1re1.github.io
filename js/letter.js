(function () {
    const scene = document.getElementById('envelopeScene');
    const seal = document.getElementById('waxSeal');
    const prompt = document.getElementById('hintPrompt');
    const nextBtn = document.getElementById('nextBtn');
    if (!scene || !seal) return;

    let sealBroken = false;
    let letterOut = false;
    let envelopeGone = false;

   
    seal.addEventListener('click', () => {
        if (sealBroken) return;
        sealBroken = true;

        seal.classList.add('breaking');
        setTimeout(() => {
            seal.classList.add('gone');
            seal.classList.remove('breaking');
            setTimeout(() => {
                scene.classList.add('flap-open');
                if (prompt) prompt.textContent = 'нажми на конверт';
                scene.addEventListener('click', openLetter, { once: true });
            }, 400);
        }, 500);
    });

  
    function openLetter() {
        if (letterOut) return;
        letterOut = true;

        scene.classList.add('letter-out');
        if (prompt) prompt.textContent = 'нажми ещё раз, чтобы убрать конверт';

        
        scene.addEventListener('click', envelopeAway, { once: true });

       
        setTimeout(() => {
            if (!envelopeGone && nextBtn) nextBtn.classList.add('appear');
        }, 20000);
    }

    
    function envelopeAway() {
        if (envelopeGone) return;
        envelopeGone = true;

        scene.classList.add('envelope-gone');
        if (prompt) prompt.classList.add('gone');

        
        setTimeout(() => {
            scene.classList.add('unfolded');
        }, 550);

        
        setTimeout(() => {
            if (nextBtn) nextBtn.classList.add('appear');
        }, 1900);
    }
})();