(() => {
    const greetingText = document.getElementById('greetingText');
    const userNameBtn = document.getElementById('userNameBtn');
    const currentTimeEl = document.getElementById('currentTime');
    const currentDateEl = document.getElementById('currentDate');

    const dialog = document.getElementById('userNameDialog');
    const form = document.getElementById('userNameForm');
    const input = document.getElementById('userNameInput');
    const errorEl = document.getElementById('userNameError');
    const cancelBtn = document.getElementById('cancelUserName');

    if (!greetingText || !currentTimeEl || !currentDateEl) return;

    let userName = Taskly.storage.getText('userName', 'Guest').trim() || 'Guest';

    function getGreetingPeriod(hour) {
        if (hour >= 5 && hour < 12) return 'Good Morning';
        if (hour >= 12 && hour < 17) return 'Good Afternoon';
        if (hour >= 17 && hour < 21) return 'Good Evening';
        return 'Good Night';
    }

    function renderGreeting() {
        const period = getGreetingPeriod(new Date().getHours());
        greetingText.textContent = `${period}, ${userName}`;
    }

    function renderClock() {
        const now = new Date();
        const pad = (n) => String(n).padStart(2, '0');
        currentTimeEl.textContent = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
        currentDateEl.textContent = now.toLocaleDateString('en-US', {
            weekday: 'short',
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    }

    Taskly.bindDialog(dialog);

    userNameBtn?.addEventListener('click', () => {
        input.value = userName;
        errorEl.classList.add('hidden');
        dialog.showModal();
        input.select();
    });

    cancelBtn?.addEventListener('click', () => dialog.close());

    form?.addEventListener('submit', (event) => {
        event.preventDefault();
        const nextName = input.value.trim();

        if (!nextName) {
            errorEl.textContent = 'Please enter a display name.';
            errorEl.classList.remove('hidden');
            input.focus();
            return;
        }

        userName = nextName;
        Taskly.storage.setText('userName', userName);
        renderGreeting();
        dialog.close();
        Taskly.toast(`Greeting updated for ${userName}.`, { type: 'success' });
    });

    renderGreeting();
    renderClock();
    setInterval(renderClock, 1000);
    setInterval(renderGreeting, 60000);
})();
