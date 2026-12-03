(() => {
    const displayEl = document.getElementById('timerDisplay');
    const statusEl = document.getElementById('timerStatus');
    const presetBadge = document.getElementById('timerPresetBadge');
    const circleEl = document.getElementById('timerCircle');
    const startBtn = document.getElementById('startTimer');
    const startLabel = document.getElementById('startTimerLabel');
    const pauseBtn = document.getElementById('pauseTimer');
    const resetBtn = document.getElementById('resetTimer');
    const settingsBtn = document.getElementById('settingsTimer');

    const dialog = document.getElementById('timerSettingsDialog');
    const form = document.getElementById('timerSettingsForm');
    const durationInput = document.getElementById('timerDurationInput');
    const errorEl = document.getElementById('timerSettingsError');
    const cancelBtn = document.getElementById('cancelTimerSettings');

    if (!displayEl || !circleEl || !startBtn) return;

    const CIRCUMFERENCE = 2 * Math.PI * 78;
    const savedDuration = parseInt(Taskly.storage.getText('timerDuration', '25'), 10);
    let duration = savedDuration >= 1 && savedDuration <= 120 ? savedDuration : 25;
    let totalSeconds = duration * 60;
    let remainingSeconds = totalSeconds;
    let intervalId = null;

    function render() {
        const minutes = Math.floor(remainingSeconds / 60);
        const seconds = remainingSeconds % 60;
        displayEl.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
        presetBadge.textContent = `${duration} min`;

        const ratio = totalSeconds > 0 ? remainingSeconds / totalSeconds : 0;
        circleEl.style.strokeDashoffset = String(CIRCUMFERENCE * (1 - ratio));
    }

    function setControls(running) {
        startBtn.disabled = running;
        pauseBtn.disabled = !running;
    }

    function playChime() {
        try {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx) return;
            const ctx = new AudioCtx();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.value = 660;
            gain.gain.setValueAtTime(0.22, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.55);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start();
            osc.stop(ctx.currentTime + 0.55);
        } catch (_) {}
    }

    function notifyComplete() {
        Taskly.toast('Focus session complete.', { type: 'success', duration: 5000 });
        playChime();

        if ('Notification' in window && Notification.permission === 'granted') {
            new Notification('Taskly Focus Timer', {
                body: `Your ${duration}-minute focus session is complete.`
            });
        }
    }

    function start() {
        if (intervalId !== null) return;

        // Request permission on explicit user interaction rather than on page load.
        if ('Notification' in window && Notification.permission === 'default') {
            Notification.requestPermission().catch(() => {});
        }

        setControls(true);
        statusEl.textContent = 'Focusing';

        intervalId = setInterval(() => {
            if (remainingSeconds > 1) {
                remainingSeconds -= 1;
                render();
                return;
            }

            remainingSeconds = 0;
            render();
            stopInterval();
            setControls(false);
            startLabel.textContent = 'Start';
            statusEl.textContent = 'Session complete';
            notifyComplete();
            remainingSeconds = totalSeconds;
            render();
        }, 1000);
    }

    function stopInterval() {
        clearInterval(intervalId);
        intervalId = null;
    }

    function pause() {
        if (intervalId === null) return;
        stopInterval();
        setControls(false);
        startLabel.textContent = 'Resume';
        statusEl.textContent = 'Paused';
    }

    function reset() {
        stopInterval();
        totalSeconds = duration * 60;
        remainingSeconds = totalSeconds;
        setControls(false);
        startLabel.textContent = 'Start';
        statusEl.textContent = 'Ready';
        render();
    }

    Taskly.bindDialog(dialog);

    startBtn.addEventListener('click', start);
    pauseBtn.addEventListener('click', pause);
    resetBtn.addEventListener('click', reset);

    settingsBtn.addEventListener('click', () => {
        durationInput.value = String(duration);
        errorEl.classList.add('hidden');
        dialog.showModal();
        durationInput.select();
    });

    cancelBtn.addEventListener('click', () => dialog.close());

    form.addEventListener('submit', (event) => {
        event.preventDefault();
        const next = parseInt(durationInput.value, 10);

        if (!Number.isInteger(next) || next < 1 || next > 120) {
            errorEl.textContent = 'Enter a whole number between 1 and 120 minutes.';
            errorEl.classList.remove('hidden');
            durationInput.focus();
            return;
        }

        duration = next;
        Taskly.storage.setText('timerDuration', duration);
        reset();
        dialog.close();
        Taskly.toast(`Timer set to ${duration} minutes.`, { type: 'info' });
    });

    render();
})();
