// GrowTopia Vend Tracker PWA
// Main App Logic

class VendTracker {
    constructor() {
        this.worlds = [];
        this.currentTab = 'dashboard';
        this.init();
    }

    init() {
        this.registerServiceWorker();
        this.loadData();
        this.setupEventListeners();
        this.render();
    }

    async registerServiceWorker() {
        if ('serviceWorker' in navigator) {
            try {
                await navigator.serviceWorker.register('sw.js');
                console.log('Service Worker registered');
            } catch (err) {
                console.log('Service Worker registration failed:', err);
            }
        }
    }

    loadData() {
        const saved = localStorage.getItem('gtVendWorlds');
        if (saved) {
            try {
                this.worlds = JSON.parse(saved);
            } catch (e) {
                console.error('Error loading data:', e);
                this.worlds = [];
            }
        }
    }

    saveData() {
        localStorage.setItem('gtVendWorlds', JSON.stringify(this.worlds));
    }

    setupEventListeners() {
        // Tab navigation
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const tab = e.currentTarget.dataset.tab;
                this.switchTab(tab);
            });
        });

        // Add world form
        document.getElementById('add-world-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addWorld();
        });

        // Add item button
        document.getElementById('add-item-btn').addEventListener('click', () => {
            this.addItemInput();
        });

        // Search input
        document.getElementById('search-input').addEventListener('input', (e) => {
            this.handleSearch(e.target.value);
        });

        // Add initial item input
        this.addItemInput();
    }

    switchTab(tab) {
        this.currentTab = tab;

        // Update nav buttons
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.tab === tab) {
                btn.classList.add('active');
            }
        });

        // Update sections
        document.querySelectorAll('.tab-section').forEach(section => {
            section.classList.remove('active');
        });
        document.getElementById(tab).classList.add('active');

        // Reset form when switching to add tab
        if (tab === 'add') {
            this.resetAddForm();
        }
    }

    addWorld() {
        const name = document.getElementById('world-name').value.trim();
        const desc = document.getElementById('world-desc').value.trim();

        if (!name) {
            alert('Nama world harus diisi!');
            return;
        }

        // Get items
        const itemInputs = document.querySelectorAll('.item-input');
        const items = [];

        itemInputs.forEach(input => {
            const nameInput = input.querySelector('input:nth-child(1)');
            const priceInput = input.querySelector('input:nth-child(2)');
            const itemName = nameInput?.value.trim();
            const itemPrice = priceInput?.value ? parseInt(priceInput.value) : null;

            if (itemName && itemPrice) {
                items.push({ name: itemName, price: itemPrice });
            }
        });

        const world = {
            id: Date.now(),
            name: name,
            desc: desc,
            items: items,
            created: new Date().toLocaleString('id-ID')
        };

        this.worlds.push(world);
        this.saveData();

        alert('✅ World berhasil ditambahkan!');
        this.resetAddForm();
        this.switchTab('dashboard');
        this.render();
    }

    addItemInput() {
        const container = document.getElementById('items-list');
        const itemInput = document.createElement('div');
        itemInput.className = 'item-input';
        itemInput.innerHTML = `
            <input type="text" placeholder="Nama Item" maxlength="50">
            <input type="number" placeholder="Harga (BGL)" min="1" max="999999">
            <button type="button" onclick="app.removeItemInput(this)">🗑️</button>
        `;
        container.appendChild(itemInput);
    }

    removeItemInput(btn) {
        btn.parentElement.remove();
    }

    resetAddForm() {
        document.getElementById('add-world-form').reset();
        document.getElementById('items-list').innerHTML = '';
        this.addItemInput();
    }

    deleteWorld(id) {
        if (confirm('Hapus world ini?')) {
            this.worlds = this.worlds.filter(w => w.id !== id);
            this.saveData();
            this.render();
        }
    }

    handleSearch(query) {
        const resultsDiv = document.getElementById('search-results');

        if (!query.trim()) {
            resultsDiv.innerHTML = `
                <div class="empty-state">
                    <p>🔍</p>
                    <p>Ketik untuk mencari item</p>
                </div>
            `;
            return;
        }

        const results = [];
        const lowerQuery = query.toLowerCase();

        this.worlds.forEach(world => {
            world.items?.forEach(item => {
                if (item.name.toLowerCase().includes(lowerQuery)) {
                    results.push({
                        worldName: world.name,
                        itemName: item.name,
                        price: item.price
                    });
                }
            });
        });

        if (results.length === 0) {
            resultsDiv.innerHTML = `
                <div class="empty-state">
                    <p>🚫</p>
                    <p>Item tidak ditemukan</p>
                </div>
            `;
            return;
        }

        resultsDiv.innerHTML = results.map(r => `
            <div class="search-result">
                <div class="search-result-world">🌍 ${r.worldName}</div>
                <div class="search-result-item">📦 ${r.itemName}</div>
                <div class="search-result-price">💰 ${r.price} BGL</div>
            </div>
        `).join('');
    }

    render() {
        this.renderDashboard();
    }

    renderDashboard() {
        // Update stats
        document.getElementById('total-worlds').textContent = this.worlds.length;

        let totalItems = 0;
        this.worlds.forEach(w => totalItems += w.items?.length || 0);
        document.getElementById('total-items').textContent = totalItems;

        // Render worlds
        const listDiv = document.getElementById('worlds-list');

        if (this.worlds.length === 0) {
            listDiv.innerHTML = `
                <div class="empty-state">
                    <p>📭</p>
                    <p>Belum ada world</p>
                    <p class="small">Tambahkan world baru untuk memulai</p>
                </div>
            `;
            return;
        }

        listDiv.innerHTML = this.worlds.map(world => `
            <div class="world-card">
                <div class="world-header">
                    <div class="world-name">🌍 ${world.name}</div>
                    <div class="world-actions">
                        <button class="btn-small delete" onclick="app.deleteWorld(${world.id})">🗑️</button>
                    </div>
                </div>
                ${world.desc ? `<div class="world-desc">${world.desc}</div>` : ''}
                <div class="world-info">
                    📦 ${world.items?.length || 0} item
                    ${world.created ? `<br>📅 ${world.created}` : ''}
                </div>
                <div class="world-items-preview">
                    ${world.items?.slice(0, 5).map(item => `
                        <div>• ${item.name} - ${item.price} BGL</div>
                    `).join('') || '<em>Tidak ada item</em>'}
                    ${world.items?.length > 5 ? `<div><em>... +${world.items.length - 5} item lagi</em></div>` : ''}
                </div>
            </div>
        `).join('');
    }
}

// Initialize app when DOM is ready
let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new VendTracker();
});
