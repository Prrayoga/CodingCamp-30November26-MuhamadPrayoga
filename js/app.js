// Shared utilities, storage safety, toast notifications, and shortcuts.
(() => {
    let storageWarned = false;

    function warnStorageUnavailable() {
        if (storageWarned) return;
        storageWarned = true;
        toast('Browser storage is unavailable. Changes will not persist after reload.', { type: 'warning' });
    }

    const storage = {
        getText(key, fallback = '') {
            try {
                const value = localStorage.getItem(key);
                return value === null ? fallback : value;
            } catch (_) {
                warnStorageUnavailable();
                return fallback;
            }
        },

        setText(key, value) {
            try {
                localStorage.setItem(key, String(value));
                return true;
            } catch (_) {
                warnStorageUnavailable();
                return false;
            }
        },

        getJSON(key, fallback) {
            try {
                const raw = localStorage.getItem(key);
                if (raw === null) return fallback;
                return JSON.parse(raw);
            } catch (_) {
                return fallback;
            }
        },

        setJSON(key, value) {
            try {
                localStorage.setItem(key, JSON.stringify(value));
                return true;
            } catch (_) {
                warnStorageUnavailable();
                return false;
            }
        }
    };

    function escapeHtml(text) {
        return String(text)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function toast(message, { type = 'info', actionLabel = '', onAction = null, duration = 3500 } = {}) {
        const region = document.getElementById('toastRegion');
        if (!region) return;

        const el = document.createElement('div');
        el.className = `neo-toast neo-toast-${type}`;
        el.setAttribute('role', type === 'error' ? 'alert' : 'status');

        const text = document.createElement('span');
        text.textContent = message;
        el.appendChild(text);

        let timerId = null;
        const dismiss = () => {
            clearTimeout(timerId);
            el.remove();
        };

        if (actionLabel && typeof onAction === 'function') {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'underline font-extrabold text-sm shrink-0';
            btn.textContent = actionLabel;
            btn.addEventListener('click', () => {
                onAction();
                dismiss();
            });
            el.appendChild(btn);
        }

        region.appendChild(el);
        timerId = setTimeout(dismiss, duration);
    }

    function bindDialog(dialog) {
        if (!dialog) return;

        dialog.addEventListener('click', (event) => {
            if (event.target === dialog) dialog.close();
        });

        const closeBtn = dialog.querySelector('.dialog-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => dialog.close());
        }
    }

    const data = {
        exportData() {
            const payload = {
                tasks: storage.getJSON('tasks', []),
                quickLinks: storage.getJSON('quickLinks', []),
                userName: storage.getText('userName', 'Guest'),
                theme: storage.getText('theme', 'light'),
                timerDuration: storage.getText('timerDuration', '25'),
                exportedAt: new Date().toISOString()
            };

            const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `taskly-backup-${new Date().toISOString().split('T')[0]}.json`;
            link.click();
            URL.revokeObjectURL(url);
            toast('Backup exported as JSON.', { type: 'success' });
        },

        importData(file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                try {
                    const parsed = JSON.parse(event.target.result);
                    if (!Array.isArray(parsed.tasks) && !Array.isArray(parsed.quickLinks)) {
                        throw new Error('Unrecognized backup structure');
                    }

                    if (Array.isArray(parsed.tasks)) storage.setJSON('tasks', parsed.tasks);
                    if (Array.isArray(parsed.quickLinks)) storage.setJSON('quickLinks', parsed.quickLinks);
                    if (typeof parsed.userName === 'string') storage.setText('userName', parsed.userName);
                    if (parsed.theme === 'light' || parsed.theme === 'dark') storage.setText('theme', parsed.theme);
                    if (parsed.timerDuration) storage.setText('timerDuration', parsed.timerDuration);

                    location.reload();
                } catch (_) {
                    toast('Could not import backup. Check that the JSON file is valid.', { type: 'error' });
                }
            };
            reader.readAsText(file);
        },

        clearAllData() {
            try {
                localStorage.clear();
                location.reload();
            } catch (_) {
                warnStorageUnavailable();
            }
        }
    };

    document.addEventListener('keydown', (event) => {
        if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
            event.preventDefault();
            document.getElementById('taskInput')?.focus();
        }

        if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
            const input = document.getElementById('taskInput');
            const form = document.getElementById('taskForm');
            if (input && form && input.value.trim()) {
                event.preventDefault();
                form.requestSubmit();
            }
        }
    });

    window.Taskly = { storage, escapeHtml, toast, bindDialog, data };
    window.utils = data;
})();
