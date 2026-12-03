(() => {
    const container = document.getElementById('quickLinksContainer');
    const addBtn = document.getElementById('addLinkBtn');
    const dialog = document.getElementById('addLinkDialog');
    const form = document.getElementById('addLinkForm');
    const nameInput = document.getElementById('linkNameInput');
    const urlInput = document.getElementById('linkUrlInput');
    const errorEl = document.getElementById('addLinkError');
    const cancelBtn = document.getElementById('cancelLink');

    if (!container || !addBtn) return;

    const DEFAULT_LINKS = [
        { id: 1, name: 'Gmail', url: 'https://mail.google.com' },
        { id: 2, name: 'GitHub', url: 'https://github.com' },
        { id: 3, name: 'YouTube', url: 'https://youtube.com' },
        { id: 4, name: 'Calendar', url: 'https://calendar.google.com' }
    ];

    const stored = Taskly.storage.getJSON('quickLinks', null);
    let links = Array.isArray(stored) ? stored : [...DEFAULT_LINKS];

    function save() {
        Taskly.storage.setJSON('quickLinks', links);
    }

    function parseValidUrl(raw) {
        try {
            const parsed = new URL(raw);
            if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
                return parsed;
            }
            return null;
        } catch (_) {
            return null;
        }
    }

    function getHostLabel(url) {
        const parsed = parseValidUrl(url);
        return parsed ? parsed.hostname.replace(/^www\./, '') : url;
    }

    function showError(message) {
        if (!message) {
            errorEl.textContent = '';
            errorEl.classList.add('hidden');
            return;
        }
        errorEl.textContent = message;
        errorEl.classList.remove('hidden');
    }

    function render() {
        container.innerHTML = '';

        if (links.length === 0) {
            const empty = document.createElement('li');
            empty.className = 'empty-box text-center py-6 px-4';
            empty.innerHTML = `
                <p class="text-sm font-bold">No quick links saved</p>
                <p class="text-xs text-muted mt-1">Click Add link above to pin a frequently visited site.</p>
            `;
            container.appendChild(empty);
            return;
        }

        links.forEach((link) => {
            const safeName = Taskly.escapeHtml(link.name);
            const safeUrl = Taskly.escapeHtml(link.url);
            const safeHost = Taskly.escapeHtml(getHostLabel(link.url));
            const initial = Taskly.escapeHtml((link.name.trim()[0] || 'L').toUpperCase());

            const li = document.createElement('li');
            li.className = 'quick-link flex items-center justify-between gap-2 p-2.5';
            li.dataset.id = String(link.id);

            li.innerHTML = `
                <a
                    href="${safeUrl}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="flex items-center gap-3 flex-1 min-w-0 rounded-lg py-0.5"
                >
                    <span class="link-monogram" aria-hidden="true">${initial}</span>
                    <span class="min-w-0 flex-1">
                        <span class="block text-sm font-bold truncate">${safeName}</span>
                        <span class="block text-xs text-muted truncate">${safeHost}</span>
                    </span>
                </a>
                <button
                    type="button"
                    class="icon-btn icon-btn-danger shrink-0"
                    data-action="delete"
                    aria-label="Delete ${safeName}"
                >
                    <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <polyline points="3 6 5 6 21 6" />
                        <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                        <path d="M10 11v6" />
                        <path d="M14 11v6" />
                        <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                    </svg>
                </button>
            `;

            container.appendChild(li);
        });
    }

    function deleteLink(id) {
        const index = links.findIndex((item) => item.id === id);
        if (index < 0) return;

        const [removed] = links.splice(index, 1);
        save();
        render();

        Taskly.toast(`Removed ${removed.name}.`, {
            type: 'info',
            actionLabel: 'Undo',
            duration: 4500,
            onAction: () => {
                links.splice(Math.min(index, links.length), 0, removed);
                save();
                render();
            }
        });
    }

    Taskly.bindDialog(dialog);

    addBtn.addEventListener('click', () => {
        nameInput.value = '';
        urlInput.value = '';
        showError('');
        dialog.showModal();
        nameInput.focus();
    });

    cancelBtn.addEventListener('click', () => dialog.close());

    form.addEventListener('submit', (event) => {
        event.preventDefault();
        const name = nameInput.value.trim();
        const url = urlInput.value.trim();

        if (!name) {
            showError('Please enter a link label.');
            nameInput.focus();
            return;
        }

        if (!parseValidUrl(url)) {
            showError('Enter a valid URL starting with http:// or https://.');
            urlInput.focus();
            return;
        }

        links.push({ id: Date.now(), name, url });
        save();
        render();
        dialog.close();
        Taskly.toast(`Added ${name}.`, { type: 'success' });
    });

    container.addEventListener('click', (event) => {
        const btn = event.target.closest('button[data-action="delete"]');
        const row = event.target.closest('li[data-id]');
        if (!btn || !row) return;

        deleteLink(Number(row.dataset.id));
    });

    render();
})();
