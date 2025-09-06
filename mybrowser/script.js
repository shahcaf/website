// Main Browser Application
class MyBrowser {
    constructor() {
        // DOM Elements
        this.tabsContainer = document.getElementById('tabs-container');
        this.tabContent = document.getElementById('content');
        this.addTabBtn = document.getElementById('add-tab');
        this.urlBar = document.getElementById('url-bar');
        this.goBtn = document.getElementById('go-btn');
        this.backBtn = document.getElementById('back-btn');
        this.forwardBtn = document.getElementById('forward-btn');
        this.refreshBtn = document.getElementById('refresh-btn');
        this.bookmarkBtn = document.getElementById('bookmark-btn');
        this.historyBtn = document.getElementById('history-btn');
        this.settingsBtn = document.getElementById('settings-btn');
        this.historyPanel = document.getElementById('history-panel');
        this.historyList = document.getElementById('history-list');
        this.clearHistoryBtn = document.getElementById('clear-history');
        this.settingsPanel = document.getElementById('settings-panel');
        this.closeSettings = document.getElementById('close-settings');
        this.zoomInBtn = document.getElementById('zoom-in');
        this.zoomOutBtn = document.getElementById('zoom-out');
        this.zoomLevel = document.getElementById('zoom-level');
        this.incognitoToggle = document.getElementById('incognito-toggle');
        this.clearDataBtn = document.getElementById('clear-data');
        this.modal = document.getElementById('add-bookmark-modal');
        this.saveBookmarkBtn = document.getElementById('save-bookmark');
        this.closeModal = document.getElementById('close-modal');
        this.cancelBookmarkBtn = document.getElementById('cancel-bookmark');
        this.bookmarksContainer = document.getElementById('bookmarks-bar');
        this.themeOptions = document.querySelectorAll('#theme-options .option-btn');
        this.engineOptions = document.querySelectorAll('#engine-options .option-btn');
        this.searchForm = document.getElementById('search-form');
        this.searchInput = document.getElementById('search');
        this.themeToggle = document.getElementById('theme-toggle');
        this.bookmarksGrid = document.getElementById('bookmarks-grid');
        this.webview = document.getElementById('webview');
        this.homeTab = document.getElementById('home-tab');
        this.browserIframe = document.getElementById('browser-iframe');
        this.searchTabs = document.querySelectorAll('.search-tab');
        this.incognitoToggle = document.getElementById('incognito-toggle');
        this.searchEngines = {
            google: { name: 'Google', url: 'https://www.google.com/search?q=', icon: 'assets/icons/google.svg' },
            bing: { name: 'Bing', url: 'https://www.bing.com/search?q=', icon: 'assets/icons/bing.svg' },
            duckduckgo: { name: 'DuckDuckGo', url: 'https://duckduckgo.com/?q=', icon: 'assets/icons/duckduckgo.svg' },
            youtube: { name: 'YouTube', url: 'https://www.youtube.com/results?search_query=', icon: 'assets/icons/youtube.svg' },
            wikipedia: { name: 'Wikipedia', url: 'https://en.wikipedia.org/w/index.php?search=', icon: 'assets/icons/wikipedia.svg' }
        };

        // State
        this.tabs = [];
        this.activeTabId = null;
        this.bookmarks = [];
        this.history = [];
        this.zoom = 100;
        this.theme = 'light';
        this.isIncognito = false;
        this.currentSearchEngine = 'google';
        this.urlInputFocused = false;
        this.historyLimit = 100;
        
        // Initialize the browser
        this.init();
    }

    // Initialize the browser
    init() {
        // Load saved state
        this.loadTheme();
        this.loadBookmarks();
        this.loadHistory();
        this.loadSettings();
        
        // Set up UI
        this.setupEventListeners();
        this.setupSearchTabs();
        this.setupSearchEngines();
        this.setupThemes();
        
        // Create initial tab
        this.createNewTab('home', 'Home', true);
        
        // Add default bookmarks if none exist
        if (this.bookmarks.length === 0) {
            this.addDefaultBookmarks();
        }
        
        // Update UI
        this.updateZoomLevel();
        this.updateIncognitoMode();
        
        console.log('MyBrowser initialized');
    }
    
    // Set up search tabs
    setupSearchTabs() {
        this.searchTabs = document.querySelectorAll('.search-tab');
        
        this.searchTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                // Update active tab
                this.searchTabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                
                // Update iframe visibility
                document.querySelectorAll('.iframe-wrapper').forEach(wrapper => {
                    wrapper.classList.remove('active');
                });
                
                const frame = document.getElementById(`${tab.dataset.source}-frame`);
                if (frame) frame.classList.add('active');
                
                // Update current search engine based on tab
                this.currentSearchEngine = tab.dataset.source;
                this.saveSettings();
            });
        });
        
        // Set initial active tab
        const activeTab = Array.from(this.searchTabs).find(tab => 
            tab.dataset.source === this.currentSearchEngine
        );
        if (activeTab) activeTab.click();
    }
    
    // Perform search based on source
    performSearch(query, source = null) {
        if (!query) return;
        
        const searchSource = source || this.currentSearchEngine;
        let url = '';
        
        // Check if it's a URL
        if (this.isValidUrl(query)) {
            url = query.startsWith('http') ? query : `https://${query}`;
        } else {
            // Use the selected search engine
            const engine = this.searchEngines[searchSource] || this.searchEngines.google;
            url = engine.url + encodeURIComponent(query);
        }
        
        // Update the active tab or create a new one
        const activeTab = this.tabs.find(tab => tab.id === this.activeTabId);
        if (activeTab) {
            this.navigateTo(activeTab.id, url);
        } else {
            this.createNewTab('Search Results', url);
        }
    }


    // Set up event listeners
    setupEventListeners() {
        // URL bar and navigation
        this.urlBar?.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                this.navigateToUrl();
            }
        });
        
        // Navigation buttons
        this.goBtn?.addEventListener('click', () => this.navigateToUrl());
        this.backBtn?.addEventListener('click', () => this.goBack());
        this.forwardBtn?.addEventListener('click', () => this.goForward());
        this.refreshBtn?.addEventListener('click', () => this.refreshPage());
        
        // Bookmark buttons
        this.bookmarkBtn?.addEventListener('click', () => this.showAddBookmarkModal());
        this.saveBookmarkBtn?.addEventListener('click', () => this.saveBookmark());
        this.closeModal?.addEventListener('click', () => this.modal.style.display = 'none');
        this.cancelBookmarkBtn?.addEventListener('click', () => this.modal.style.display = 'none');
        
        // Tab management
        this.addTabBtn?.addEventListener('click', () => this.createNewTab('New Tab'));
        
        // Settings
        this.settingsBtn?.addEventListener('click', () => this.settingsPanel?.classList.add('visible'));
        this.closeSettings?.addEventListener('click', () => {
            this.settingsPanel?.classList.remove('visible');
        });
        
        // Zoom controls
        this.zoomInBtn?.addEventListener('click', () => this.adjustZoom(10));
        this.zoomOutBtn?.addEventListener('click', () => this.adjustZoom(-10));
        
        // Incognito mode
        this.incognitoToggle?.addEventListener('change', (e) => {
            this.isIncognito = e.target.checked;
            this.saveSettings();
            this.updateIncognitoMode();
        });
        
        // Clear data
        this.clearDataBtn?.addEventListener('click', () => this.clearBrowsingData());
        
        // History panel
        this.historyBtn?.addEventListener('click', () => this.toggleHistoryPanel());
        this.clearHistoryBtn?.addEventListener('click', () => this.clearHistory());
        
        // Close panels when clicking outside
        document.addEventListener('click', (e) => {
            // Close history panel
            if (this.historyPanel && !this.historyPanel.contains(e.target) && 
                e.target !== this.historyBtn && !this.historyBtn.contains(e.target)) {
                this.historyPanel.classList.remove('visible');
            }
            
            // Close settings panel
            if (this.settingsPanel && !this.settingsPanel.contains(e.target) && 
                e.target !== this.settingsBtn && !this.settingsBtn.contains(e.target)) {
                this.settingsPanel.classList.remove('visible');
            }
            
            // Close bookmark modal
            if (this.modal && e.target === this.modal) {
                this.modal.style.display = 'none';
            }
        });
        
        // Tab management (event delegation)
        this.tabsContainer?.addEventListener('click', (e) => {
            // Handle tab close button
            if (e.target.classList.contains('tab-close')) {
                const tabElement = e.target.closest('.tab');
                if (tabElement) {
                    this.closeTab(tabElement.dataset.tabId);
                    e.stopPropagation();
                }
            } 
            // Handle tab click
            else if (e.target.classList.contains('tab') || e.target.closest('.tab')) {
                const tabElement = e.target.classList.contains('tab') ? 
                    e.target : e.target.closest('.tab');
                if (tabElement) {
                    this.switchTab(tabElement.dataset.tabId);
                }
            }
        });
        
        // Handle window resize
        window.addEventListener('resize', () => this.handleResize());
    }
    
    // Tab Management
    createNewTab(title = 'New Tab', url = 'about:blank', isHome = false) {
        const tabId = `tab-${Date.now()}`;
        const tab = document.createElement('div');
        tab.className = 'tab' + (isHome ? ' home' : '');
        tab.dataset.tabId = tabId;
        
        // Create tab content
        tab.innerHTML = `
            <span class="tab-favicon">${isHome ? '🏠' : '🌐'}</span>
            <span class="tab-title">${title}</span>
            <span class="tab-close">&times;</span>
        `;
        
        // Create iframe for the tab
        const iframe = document.createElement('iframe');
        iframe.className = 'browser-iframe';
        iframe.id = `iframe-${tabId}`;
        if (url && url !== 'about:blank') {
            iframe.src = url;
        }
        
        // Add to DOM
        this.tabsContainer.insertBefore(tab, this.addTabBtn);
        this.tabContent.appendChild(iframe);
        
        // Add to tabs array
        this.tabs.push({
            id: tabId,
            title: title,
            url: url,
            favicon: isHome ? '🏠' : '🌐',
            iframe: iframe,
            isHome: isHome
        });
        
        // Switch to the new tab
        this.switchTab(tabId);
        
        return tabId;
    }
    
    // Switch to a specific tab
    switchTab(tabId) {
        // Hide all iframes
        document.querySelectorAll('.browser-iframe').forEach(iframe => {
            iframe.style.display = 'none';
        });
        
        // Update active tab in UI
        document.querySelectorAll('.tab').forEach(tab => {
            tab.classList.remove('active');
        });
        
        const tab = this.tabs.find(t => t.id === tabId);
        if (!tab) return;
        
        // Show the selected tab
        const tabElement = document.querySelector(`.tab[data-tab-id="${tabId}"]`);
        if (tabElement) {
            tabElement.classList.add('active');
        }
        
        // Show the corresponding iframe
        tab.iframe.style.display = 'block';
        
        // Update URL bar and title
        if (tab.url) {
            this.urlBar.value = tab.url;
            document.title = `${tab.title} - MyBrowser`;
        }
        
        // Update navigation buttons
        this.updateNavigationButtons();
        
        // Update active tab ID
        this.activeTabId = tabId;
    }
    
    // Close a tab
    closeTab(tabId) {
        // Don't close the last tab
        if (this.tabs.length <= 1) return;
        
        const tabIndex = this.tabs.findIndex(t => t.id === tabId);
        if (tabIndex === -1) return;
        
        const tab = this.tabs[tabIndex];
        
        // Remove tab from DOM
        const tabElement = document.querySelector(`.tab[data-tab-id="${tabId}"]`);
        if (tabElement) tabElement.remove();
        
        // Remove iframe from DOM
        if (tab.iframe) {
            tab.iframe.remove();
        }
        
        // Remove from tabs array
        this.tabs.splice(tabIndex, 1);
        
        // Switch to another tab if needed
        if (this.activeTabId === tabId) {
            const newTabIndex = Math.min(tabIndex, this.tabs.length - 1);
            if (newTabIndex >= 0) {
                this.switchTab(this.tabs[newTabIndex].id);
            }
        }
    }
    
    // Navigation
    navigateTo(tabId, url) {
        const tab = this.tabs.find(t => t.id === tabId);
        if (!tab) return;
        
        // Update tab URL and title
        tab.url = url;
        tab.title = this.extractDomain(url) || 'New Tab';
        
        // Update tab in UI
        const tabElement = document.querySelector(`.tab[data-tab-id="${tabId}"]`);
        if (tabElement) {
            const titleElement = tabElement.querySelector('.tab-title');
            if (titleElement) {
                titleElement.textContent = tab.title;
            }
        }
        
        // Navigate iframe
        if (tab.iframe) {
            tab.iframe.src = url;
            
            // Update favicon when page loads
            tab.iframe.onload = () => {
                try {
                    const doc = tab.iframe.contentDocument || tab.iframe.contentWindow.document;
                    const favicon = this.extractFavicon(doc);
                    if (favicon) {
                        this.updateTabFavicon(tabId, favicon);
                    }
                } catch (e) {
                    console.error('Error accessing iframe content:', e);
                }
            };
        }
        
        // Add to history if not in incognito mode
        if (!this.isIncognito) {
            this.addToHistory(url, tab.title);
        }
        
        // Update URL bar
        this.urlBar.value = url;
    }
    
    // Navigate to URL from address bar
    navigateToUrl() {
        const url = this.urlBar.value.trim();
        if (!url) return;
        
        const activeTab = this.tabs.find(tab => tab.id === this.activeTabId);
        if (!activeTab) return;
        
        let targetUrl = url;
        
        // Add https:// if no protocol is specified and it's not a search term
        if (!/^https?:\/\//.test(url) && !/^\w+\.\w/.test(url)) {
            // Treat as search
            this.performSearch(url);
            return;
        } else if (!/^https?:\/\//.test(url)) {
            targetUrl = 'https://' + url;
        }
        
        this.navigateTo(activeTab.id, targetUrl);
    }
    
    // Navigation controls
    goBack() {
        const tab = this.tabs.find(t => t.id === this.activeTabId);
        if (tab && tab.iframe && tab.iframe.contentWindow.history) {
            tab.iframe.contentWindow.history.back();
        }
    }
    
    goForward() {
        const tab = this.tabs.find(t => t.id === this.activeTabId);
        if (tab && tab.iframe && tab.iframe.contentWindow.history) {
            tab.iframe.contentWindow.history.forward();
        }
    }
    
    refreshPage() {
        const tab = this.tabs.find(t => t.id === this.activeTabId);
        if (tab && tab.iframe) {
            tab.iframe.contentWindow.location.reload();
        }
    }
    
    // Settings
    loadSettings() {
        const settings = JSON.parse(localStorage.getItem('browserSettings') || '{}');
        
        if (settings.theme) {
            this.theme = settings.theme;
            document.documentElement.setAttribute('data-theme', this.theme);
        }
        
        if (settings.zoom) {
            this.zoom = settings.zoom;
            this.updateZoomLevel();
        }
        
        if (settings.searchEngine) {
            this.currentSearchEngine = settings.searchEngine;
        }
        
        if (settings.incognito !== undefined) {
            this.isIncognito = settings.incognito;
            this.incognitoToggle.checked = this.isIncognito;
        }
    }
    
    saveSettings() {
        const settings = {
            theme: this.theme,
            zoom: this.zoom,
            searchEngine: this.currentSearchEngine,
            incognito: this.isIncognito
        };
        
        localStorage.setItem('browserSettings', JSON.stringify(settings));
    }
    
    // Theme management
    setupThemes() {
        this.themeOptions?.forEach(option => {
            option.addEventListener('click', () => {
                const theme = option.dataset.theme;
                this.theme = theme;
                document.documentElement.setAttribute('data-theme', theme);
                this.saveSettings();
                
                // Update active state
                this.themeOptions.forEach(opt => opt.classList.remove('active'));
                option.classList.add('active');
            });
            
            // Set initial active theme
            if (option.dataset.theme === this.theme) {
                option.classList.add('active');
            }
        });
    }
    
    // Search engine setup
    setupSearchEngines() {
        this.engineOptions?.forEach(option => {
            option.addEventListener('click', () => {
                const engine = option.dataset.engine;
                if (this.searchEngines[engine]) {
                    this.currentSearchEngine = engine;
                    this.saveSettings();
                    
                    // Update active state
                    this.engineOptions.forEach(opt => opt.classList.remove('active'));
                    option.classList.add('active');
                }
            });
            
            // Set initial active engine
            if (option.dataset.engine === this.currentSearchEngine) {
                option.classList.add('active');
            }
        });
    }
    
    // Zoom controls
    adjustZoom(delta) {
        this.zoom = Math.min(Math.max(50, this.zoom + delta), 200);
        this.updateZoomLevel();
        this.saveSettings();
    }
    
    updateZoomLevel() {
        if (this.zoomLevel) {
            this.zoomLevel.textContent = `${this.zoom}%`;
        }
        
        // Apply zoom to all iframes
        document.querySelectorAll('.browser-iframe').forEach(iframe => {
            iframe.style.zoom = `${this.zoom}%`;
        });
    }
    
    // Incognito mode
    updateIncognitoMode() {
        if (this.isIncognito) {
            document.body.classList.add('incognito');
        } else {
            document.body.classList.remove('incognito');
        }
    }
    
    // URL Bar Setup
    setupUrlBar() {
        // URL input focus/blur
        this.urlBar.addEventListener('focus', () => {
            this.urlInputFocused = true;
            this.updateUrlSuggestions();
        });
        
        urlBar.addEventListener('blur', () => {
            // Small delay to allow click events on suggestions
            setTimeout(() => {
                urlInputFocused = false;
                document.getElementById('url-suggestions').style.display = 'none';
            }, 200);
        });
        
        // URL input changes
        urlBar.addEventListener('input', () => {
            updateUrlSuggestions();
        });
    }
    
    // Update URL suggestions based on input and history
    function updateUrlSuggestions() {
        const input = urlBar.value.trim().toLowerCase();
        const suggestions = document.getElementById('url-suggestions');
        
        if (!input) {
            suggestions.style.display = 'none';
            return;
        }
        
        // Clear previous suggestions
        suggestions.innerHTML = '';
        
        // Get matching history items
        const matchingHistory = browsingHistory
            .filter(item => 
                item.title.toLowerCase().includes(input) || 
                item.url.toLowerCase().includes(input)
            )
            .slice(0, 5); // Limit to 5 suggestions
        
        // Add matching history to suggestions
        matchingHistory.forEach(item => {
            const option = document.createElement('option');
            option.value = item.url;
            option.textContent = `${item.title} (${new URL(item.url).hostname})`;
            suggestions.appendChild(option);
        });
        
        // Show suggestions if there are any
        if (suggestions.children.length > 0) {
            suggestions.style.display = 'block';
        } else {
            suggestions.style.display = 'none';
        }
    }
    
    // Navigation functions
    function navigateToUrl() {
        let url = urlBar.value.trim();
        
        if (!url) return;
        
        // Check if it's a URL or a search term
        if (!isValidUrl(url)) {
            // If it's not a valid URL, treat it as a search term
            url = `https://www.google.com/search?q=${encodeURIComponent(url)}`;
        } else if (!url.startsWith('http://') && !url.startsWith('https://')) {
            // Add https:// if missing
            url = 'https://' + url;
        }
        
        // Update the webview source
        webview.src = url;
        
        // Update the URL bar
        urlBar.value = url;
        
        // Update the tab's title and URL
        updateActiveTab({
            url: url,
            title: 'Loading...'
        });
        
        // Add to history (actual title will be updated when page loads)
        addToHistory(url, 'Loading...');
    }
    
    function goBack() {
        if (webview.contentWindow.history) {
            webview.contentWindow.history.back();
        }
    }
    
    function goForward() {
        if (webview.contentWindow.history) {
            webview.contentWindow.history.forward();
        }
    }
    
    function refreshPage() {
        webview.contentWindow.location.reload();
    }
    
    // Tab management
    function createNewTab(id = null, title = 'New Tab', isHome = false, url = null) {
        const tabId = id || 'tab-' + Date.now();
        const tabTitle = title || 'New Tab';
        
        // Create tab element
        const tab = document.createElement('div');
        tab.className = 'tab' + (isHome ? ' active' : '');
        tab.dataset.tabId = tabId;
        tab.innerHTML = `
            <span>${tabTitle}</span>
            <span class="close-tab">&times;</span>
        `;
        
        // Insert before the add tab button
        tabsContainer.insertBefore(tab, addTabBtn);
        
        // Add to tabs array
        tabs.push({
            id: tabId,
            title: tabTitle,
            url: url || (isHome ? 'home' : 'about:blank'),
            element: tab
        });
        
        // Activate the new tab
        switchTab(tabId);
        
        return tabId;
    }
    
    function switchTab(tabId) {
        // Deactivate all tabs
        document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
        
        // Find the tab
        const tab = tabs.find(t => t.id === tabId);
        if (!tab) return;
        
        // Activate the tab
        tab.element.classList.add('active');
        
        // Show the appropriate content
        if (tabId === 'home') {
            homeTab.classList.add('active');
            browserIframe.classList.remove('active');
            urlBar.value = '';
        } else {
            browserIframe.classList.add('active');
            webview.src = tab.url;
            urlBar.value = tab.url;
        }
        
        activeTabId = tabId;
    }
    
    function closeTab(tabId) {
        // Don't close the home tab
        if (tabId === 'home') return;
        
        // Find the tab
        const tabIndex = tabs.findIndex(t => t.id === tabId);
        if (tabIndex === -1) return;
        
        // Remove the tab element
        tabs[tabIndex].element.remove();
        
        // Remove from tabs array
        tabs.splice(tabIndex, 1);
        
        // If the closed tab was active, switch to the home tab
        if (activeTabId === tabId) {
            switchTab('home');
        }
    }
    
    function updateActiveTab(updates) {
        const tab = tabs.find(t => t.id === activeTabId);
        if (!tab) return;
        
        Object.assign(tab, updates);
        
        // Update the tab title if it changed
        if (updates.title) {
            const titleElement = tab.element.querySelector('span:first-child');
            if (titleElement) {
                titleElement.textContent = updates.title.length > 15 
                    ? updates.title.substring(0, 15) + '...' 
                    : updates.title;
            }
        }
    }
    
    // History functions
    function loadHistory() {
        browsingHistory = JSON.parse(localStorage.getItem('browsingHistory') || '[]');
        renderHistory();
    }
    
    function saveHistory() {
        localStorage.setItem('browsingHistory', JSON.stringify(browsingHistory));
    }
    
    function addToHistory(url, title) {
        // Don't add home or blank pages to history
        if (url === 'home' || url === 'about:blank') return;
        
        // Check if this URL is already in history
        const existingIndex = browsingHistory.findIndex(item => item.url === url);
        
        if (existingIndex !== -1) {
            // Update existing entry
            browsingHistory[existingIndex] = {
                ...browsingHistory[existingIndex],
                title: title,
                timestamp: Date.now()
            };
        } else {
            // Add new entry
            browsingHistory.unshift({
                url: url,
                title: title,
                timestamp: Date.now()
            });
            
            // Limit history size
            if (browsingHistory.length > historyLimit) {
                browsingHistory = browsingHistory.slice(0, historyLimit);
            }
        }
        
        saveHistory();
        renderHistory();
    }
    
    function renderHistory() {
        const historyList = document.getElementById('history-list');
        if (!historyList) return;
        
        historyList.innerHTML = '';
        
        // Group history by date
        const today = new Date().toDateString();
        const yesterday = new Date(Date.now() - 86400000).toDateString();
        
        const todayItems = [];
        const yesterdayItems = [];
        const olderItems = [];
        
        browsingHistory.forEach(item => {
            const itemDate = new Date(item.timestamp).toDateString();
            if (itemDate === today) {
                todayItems.push(item);
            } else if (itemDate === yesterday) {
                yesterdayItems.push(item);
            } else {
                olderItems.push(item);
            }
        });
        
        // Render today's items
        if (todayItems.length > 0) {
            renderHistorySection('Today', todayItems, historyList);
        }
        
        // Render yesterday's items
        if (yesterdayItems.length > 0) {
            renderHistorySection('Yesterday', yesterdayItems, historyList);
        }
        
        // Render older items
        if (olderItems.length > 0) {
            renderHistorySection('Older', olderItems, historyList);
        }
    }
    
    function renderHistorySection(title, items, container) {
        const section = document.createElement('div');
        section.className = 'history-section';
        
        const sectionTitle = document.createElement('h4');
        sectionTitle.className = 'history-section-title';
        sectionTitle.textContent = title;
        section.appendChild(sectionTitle);
        
        const list = document.createElement('ul');
        list.className = 'history-section-list';
        
        items.forEach(item => {
            const li = document.createElement('li');
            li.className = 'history-item';
            
            const domain = new URL(item.url).hostname.replace('www.', '');
            const timeString = new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            
            li.innerHTML = `
                <div class="history-item-content">
                    <div class="history-item-title">${item.title || domain}</div>
                    <div class="history-item-url">${domain}</div>
                </div>
                <div class="history-item-time">${timeString}</div>
                <button class="history-item-remove" data-url="${encodeURIComponent(item.url)}">&times;</button>
            `;
            
            // Add click event to navigate to the URL
            li.addEventListener('click', (e) => {
                if (!e.target.classList.contains('history-item-remove')) {
                    navigateToHistoryItem(item.url);
                }
            });
            
            // Add click event to remove button
            const removeBtn = li.querySelector('.history-item-remove');
            removeBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                removeFromHistory(item.url);
            });
            
            list.appendChild(li);
        });
        
        section.appendChild(list);
        container.appendChild(section);
    }
    
    function removeFromHistory(url) {
        browsingHistory = browsingHistory.filter(item => item.url !== url);
        saveHistory();
        renderHistory();
    }
    
    function clearHistory() {
        if (confirm('Are you sure you want to clear all browsing history? This cannot be undone.')) {
            browsingHistory = [];
            saveHistory();
            renderHistory();
        }
    }
    
    function navigateToHistoryItem(url) {
        if (activeTabId === 'home') {
            // If on home tab, open in new tab
            const tabId = createNewTab(null, 'Loading...', false, url);
            setTimeout(() => {
                webview.src = url;
                updateActiveTab({
                    url: url,
                    title: 'Loading...'
                });
            }, 0);
        } else {
            // Otherwise, navigate in current tab
            webview.src = url;
            updateActiveTab({
                url: url,
                title: 'Loading...'
            });
        }
        
        // Close history panel
        document.getElementById('history-panel').classList.remove('visible');
    }
    
    function toggleHistoryPanel() {
        const panel = document.getElementById('history-panel');
        panel.classList.toggle('visible');
    }
    
    // Bookmark functions
    function loadBookmarks() {
        bookmarks = JSON.parse(localStorage.getItem('bookmarks') || '[]');
        renderBookmarks();
    }
    
    function saveBookmarks() {
        localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
        renderBookmarks();
    }
    
    function addDefaultBookmarks() {
        const defaultBookmarks = [
            { name: 'Google', url: 'https://www.google.com' },
            { name: 'YouTube', url: 'https://www.youtube.com' },
            { name: 'GitHub', url: 'https://www.github.com' },
            { name: 'Twitter', url: 'https://www.twitter.com' },
            { name: 'Reddit', url: 'https://www.reddit.com' }
        ];
        
        bookmarks = [...defaultBookmarks];
        saveBookmarks();
    }
    
    function renderBookmarks() {
        if (!bookmarksGrid) return;
        
        bookmarksGrid.innerHTML = '';
        
        bookmarks.forEach((bookmark, index) => {
            const bookmarkElement = document.createElement('a');
            bookmarkElement.href = '#';
            bookmarkElement.className = 'bookmark';
            bookmarkElement.dataset.index = index;
            bookmarkElement.innerHTML = `
                <div class="bookmark-icon">${bookmark.name.charAt(0).toUpperCase()}</div>
                <span class="bookmark-name">${bookmark.name}</span>
            `;
            
            bookmarkElement.addEventListener('click', (e) => {
                e.preventDefault();
                navigateToBookmark(bookmark.url);
            });
            
            // Add context menu for deleting bookmarks
            bookmarkElement.addEventListener('contextmenu', (e) => {
                e.preventDefault();
                if (confirm(`Delete bookmark "${bookmark.name}"?`)) {
                    bookmarks.splice(index, 1);
                    saveBookmarks();
                }
            });
            
            bookmarksGrid.appendChild(bookmarkElement);
        });
    }
    
    function navigateToBookmark(url) {
        // If we're on the home tab, create a new tab for the bookmark
        if (activeTabId === 'home') {
            const tabId = createNewTab();
            setTimeout(() => {
                webview.src = url;
                updateActiveTab({
                    url: url,
                    title: 'Loading...'
                });
            }, 0);
        } else {
            // Otherwise, navigate in the current tab
            webview.src = url;
            updateActiveTab({
                url: url,
                title: 'Loading...'
            });
        }
    }
    
    function showAddBookmarkModal() {
        if (activeTabId === 'home') return;
        
        const currentUrl = webview.src;
        const currentTitle = webview.contentDocument?.title || currentUrl;
        
        bookmarkNameInput.value = currentTitle;
        bookmarkUrlInput.value = currentUrl;
        
        modal.style.display = 'flex';
        bookmarkNameInput.focus();
    }
    
    function saveBookmark() {
        const name = bookmarkNameInput.value.trim();
        let url = bookmarkUrlInput.value.trim();
        
        if (!name || !url) {
            alert('Please fill in both fields');
            return;
        }
        
        // Add https:// if missing
        if (!url.startsWith('http://') && !url.startsWith('https://')) {
            url = 'https://' + url;
        }
        
        // Check if bookmark already exists
        const exists = bookmarks.some(bookmark => 
            bookmark.url === url || bookmark.name === name
        );
        
        if (exists) {
            alert('A bookmark with this name or URL already exists');
            return;
        }
        
        // Add the new bookmark
        bookmarks.unshift({
            name: name,
            url: url
        });
            document.body.classList.remove('dark-theme');
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        }
    }
    
    function toggleTheme() {
        const isDarkMode = document.body.classList.toggle('dark-theme');
        localStorage.setItem('darkMode', isDarkMode);
        
        if (isDarkMode) {
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        } else {
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        }
    }
    
    // Search function
    function handleSearch(e) {
        e.preventDefault();
        const query = searchInput.value.trim();
        if (query) {
            const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
            
            if (activeTabId === 'home') {
                const tabId = createNewTab();
                setTimeout(() => {
                    webview.src = searchUrl;
                    updateActiveTab({
                        url: searchUrl,
                        title: `Search: ${query}`
                    });
                }, 0);
            } else {
                webview.src = searchUrl;
                updateActiveTab({
                    url: searchUrl,
                    title: `Search: ${query}`
                });
            }
        }
    }
    
    // Clear browsing data
    function clearBrowsingData() {
        if (confirm('Are you sure you want to clear all bookmarks and browsing data? This cannot be undone.')) {
            // Clear bookmarks
            localStorage.removeItem('bookmarks');
            bookmarks = [];
            
            // Clear history
            localStorage.removeItem('browsingHistory');
            browsingHistory = [];
            
            // Reset to default bookmarks
            addDefaultBookmarks();
            
            // Re-render UI
            renderBookmarks();
            renderHistory();
        }
    }
    
    // Helper functions
    isValidUrl(string) {
        try {
            new URL(string);
            return true;
        } catch (_) {
            return false;
        }
    }
    
    extractDomain(url) {
        try {
            const domain = new URL(url).hostname.replace('www.', '');
            return domain.split('.')[0];
        } catch (e) {
            return '';
        }
    }
    
    extractFavicon(doc) {
        try {
            // Try to find favicon in the document
            const links = doc.querySelectorAll('link[rel*="icon"]');
            if (links.length > 0) {
                return links[0].href;
            }
            
            // Fallback to default favicon location
            const baseUrl = new URL(doc.location.href);
            return `${baseUrl.origin}/favicon.ico`;
        } catch (e) {
            return '';
        }
    }
    
    updateTabFavicon(tabId, faviconUrl) {
        const tab = this.tabs.find(t => t.id === tabId);
        if (!tab) return;
        
        const tabElement = document.querySelector(`.tab[data-tab-id="${tabId}"]`);
        if (!tabElement) return;
        
        let faviconElement = tabElement.querySelector('.tab-favicon');
        if (!faviconElement) return;
        
        // Create image to load favicon
        const img = new Image();
        img.onload = () => {
            // If image loads successfully, use it as favicon
            faviconElement.innerHTML = '';
            faviconElement.appendChild(img);
        };
        img.onerror = () => {
            // If image fails to load, use default favicon
            faviconElement.textContent = tab.isHome ? '🏠' : '🌐';
        };
        img.src = faviconUrl;
        img.style.width = '16px';
        img.style.height = '16px';
    }
    
    updateNavigationButtons() {
        const tab = this.tabs.find(t => t.id === this.activeTabId);
        if (!tab || !tab.iframe) return;
        
        try {
            // These will throw cross-origin errors if not on the same domain
            this.backBtn.disabled = !tab.iframe.contentWindow.history || 
                                  tab.iframe.contentWindow.history.length <= 0;
            this.forwardBtn.disabled = !tab.iframe.contentWindow.history || 
                                     tab.iframe.contentWindow.history.length <= 0;
        } catch (e) {
            // Cross-origin error, disable navigation
            this.backBtn.disabled = true;
            this.forwardBtn.disabled = true;
        }
    }
    
    // Initialize the browser when DOM is loaded
    static init() {
        document.addEventListener('DOMContentLoaded', () => {
            window.browser = new MyBrowser();
        });
    }
    
    // Bookmark management
    loadBookmarks() {
        try {
            const savedBookmarks = localStorage.getItem('browserBookmarks');
            if (savedBookmarks) {
                this.bookmarks = JSON.parse(savedBookmarks);
                this.renderBookmarks();
            }
        } catch (e) {
            console.error('Error loading bookmarks:', e);
            this.bookmarks = [];
        }
    }
    
    saveBookmarks() {
        try {
            localStorage.setItem('browserBookmarks', JSON.stringify(this.bookmarks));
            this.renderBookmarks();
        } catch (e) {
            console.error('Error saving bookmarks:', e);
        }
    }
    
    addBookmark(url, title, folder = '') {
        // Check if bookmark already exists
        const exists = this.bookmarks.some(
            b => b.url === url && b.folder === folder
        );
        
        if (!exists) {
            this.bookmarks.push({
                id: `bookmark-${Date.now()}`,
                url,
                title: title || this.extractDomain(url) || 'New Bookmark',
                folder,
                dateAdded: new Date().toISOString()
            });
            this.saveBookmarks();
            return true;
        }
        return false;
    }
    
    removeBookmark(bookmarkId) {
        const index = this.bookmarks.findIndex(b => b.id === bookmarkId);
        if (index !== -1) {
            this.bookmarks.splice(index, 1);
            this.saveBookmarks();
            return true;
        }
        return false;
    }
    
    renderBookmarks() {
        if (!this.bookmarksContainer) return;
        
        // Group bookmarks by folder
        const folders = {};
        this.bookmarks.forEach(bookmark => {
            const folder = bookmark.folder || 'Other';
            if (!folders[folder]) {
                folders[folder] = [];
            }
            folders[folder].push(bookmark);
        });
        
        // Render bookmarks
        let html = '';
        for (const [folder, bookmarks] of Object.entries(folders)) {
            html += `
                <div class="bookmark-folder">
                    <div class="folder-header">${folder}</div>
                    <div class="bookmark-items">
                        ${bookmarks.map(bookmark => `
                            <div class="bookmark-item" data-id="${bookmark.id}">
                                <img src="${this.getFaviconUrl(bookmark.url)}" class="bookmark-favicon">
                                <span class="bookmark-title">${bookmark.title}</span>
                                <button class="bookmark-remove" data-id="${bookmark.id}">&times;</button>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        }
        
        this.bookmarksContainer.innerHTML = html || '<p>No bookmarks yet. Add some to see them here.</p>';
        
        // Add event listeners for bookmark clicks and remove buttons
        this.bookmarksContainer.querySelectorAll('.bookmark-item').forEach(item => {
            const url = this.bookmarks.find(b => b.id === item.dataset.id)?.url;
            if (url) {
                item.addEventListener('click', (e) => {
                    if (!e.target.classList.contains('bookmark-remove')) {
                        this.navigateTo(this.activeTabId, url);
                    }
                });
                
                const removeBtn = item.querySelector('.bookmark-remove');
                if (removeBtn) {
                    removeBtn.addEventListener('click', (e) => {
                        e.stopPropagation();
                        this.removeBookmark(removeBtn.dataset.id);
                    });
                }
            }
        });
    }
    
    // History management
    loadHistory() {
        try {
            const savedHistory = localStorage.getItem('browserHistory');
            if (savedHistory) {
                this.history = JSON.parse(savedHistory);
                this.renderHistory();
            }
        } catch (e) {
            console.error('Error loading history:', e);
            this.history = [];
        }
    }
    
    saveHistory() {
        try {
            // Keep only the last 1000 history items
            if (this.history.length > 1000) {
                this.history = this.history.slice(-1000);
            }
            localStorage.setItem('browserHistory', JSON.stringify(this.history));
            this.renderHistory();
        } catch (e) {
            console.error('Error saving history:', e);
        }
    }
    
    addToHistory(url, title = '') {
        if (this.isIncognito) return;
        
        // Remove any existing entry with the same URL
        this.history = this.history.filter(item => item.url !== url);
        
        // Add new entry
        this.history.push({
            id: `history-${Date.now()}`,
            url,
            title: title || this.extractDomain(url) || 'Untitled',
            timestamp: new Date().toISOString()
        });
        
        this.saveHistory();
    }
    
    clearHistory() {
        if (confirm('Are you sure you want to clear all browsing history?')) {
            this.history = [];
            this.saveHistory();
        }
    }
    
    renderHistory() {
        if (!this.historyList) return;
        
        // Group history by date
        const today = new Date().toDateString();
        const yesterday = new Date(Date.now() - 86400000).toDateString();
        
        const grouped = {
            'Today': [],
            'Yesterday': [],
            'Older': []
        };
        
        this.history.slice().reverse().forEach(item => {
            const itemDate = new Date(item.timestamp).toDateString();
            if (itemDate === today) {
                grouped['Today'].push(item);
            } else if (itemDate === yesterday) {
                grouped['Yesterday'].push(item);
            } else {
                grouped['Older'].push(item);
            }
        });
        
        // Render history
        let html = '';
        for (const [date, items] of Object.entries(grouped)) {
            if (items.length === 0) continue;
            
            html += `
                <div class="history-group">
                    <div class="history-date">${date}</div>
                    ${items.slice(0, 50).map(item => `
                        <div class="history-item" data-id="${item.id}">
                            <img src="${this.getFaviconUrl(item.url)}" class="history-favicon">
                            <div class="history-details">
                                <div class="history-title">${item.title}</div>
                                <div class="history-url">${item.url}</div>
                            </div>
                            <button class="history-remove" data-id="${item.id}">&times;</button>
                        </div>
                    `).join('')}
                </div>
            `;
        }
        
        this.historyList.innerHTML = html || '<p>No browsing history yet.</p>';
        
        // Add event listeners for history items
        this.historyList.querySelectorAll('.history-item').forEach(item => {
            const historyItem = this.history.find(h => h.id === item.dataset.id);
            if (historyItem) {
                item.addEventListener('click', (e) => {
                    if (!e.target.classList.contains('history-remove')) {
                        this.navigateTo(this.activeTabId, historyItem.url);
                        this.historyPanel?.classList.remove('visible');
                    }
                });
                
                const removeBtn = item.querySelector('.history-remove');
                if (removeBtn) {
                    removeBtn.addEventListener('click', (e) => {
                        e.stopPropagation();
                        this.removeFromHistory(removeBtn.dataset.id);
                    });
                }
            }
        });
    }
    
    removeFromHistory(historyId) {
        this.history = this.history.filter(item => item.id !== historyId);
        this.saveHistory();
    }
    
    // Settings and UI
    toggleHistoryPanel() {
        if (this.historyPanel) {
            this.historyPanel.classList.toggle('visible');
            if (this.historyPanel.classList.contains('visible')) {
                this.renderHistory();
            }
        }
    }
    
    showAddBookmarkModal() {
        const tab = this.tabs.find(t => t.id === this.activeTabId);
        if (!tab || !tab.url) return;
        
        if (this.modal) {
            const titleInput = this.modal.querySelector('#bookmark-title');
            const urlInput = this.modal.querySelector('#bookmark-url');
            const folderInput = this.modal.querySelector('#bookmark-folder');
            
            if (titleInput) titleInput.value = tab.title || '';
            if (urlInput) urlInput.value = tab.url;
            if (folderInput) folderInput.value = '';
            
            this.modal.style.display = 'block';
        }
    }
    
    saveBookmark() {
        const title = document.getElementById('bookmark-title')?.value.trim();
        const url = document.getElementById('bookmark-url')?.value.trim();
        const folder = document.getElementById('bookmark-folder')?.value.trim() || '';
        
        if (!url) return;
        
        if (this.addBookmark(url, title, folder)) {
            this.modal.style.display = 'none';
        } else {
            alert('This bookmark already exists!');
        }
    }
    
    clearBrowsingData() {
        if (confirm('Are you sure you want to clear all browsing data? This cannot be undone.')) {
            // Clear history
            this.history = [];
            this.saveHistory();
            
            // Clear cookies and local storage
            localStorage.clear();
            
            // Reload the page to apply changes
            window.location.reload();
        }
    }
    
    // Helper functions
    getFaviconUrl(url) {
        try {
            const domain = new URL(url).hostname;
            return `https://www.google.com/s2/favicons?domain=${domain}&sz=32`;
        } catch (e) {
            return 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><text y="16">🌐</text></svg>';
        }
    }
    
    // Initialize the browser
    init() {
        // Load saved state
        this.loadTheme();
        this.loadBookmarks();
        this.loadHistory();
        this.loadSettings();
        
        // Set up UI
        this.setupEventListeners();
        this.setupSearchTabs();
        this.setupSearchEngines();
        this.setupThemes();
        
        // Create initial tab
        this.createNewTab('home', 'Home', true);
        
        // Add default bookmarks if none exist
        if (this.bookmarks.length === 0) {
            this.addDefaultBookmarks();
        }
        
        // Update UI
        this.updateZoomLevel();
        this.updateIncognitoMode();
        
        console.log('MyBrowser initialized');
    }
    
    // Add default bookmarks
    addDefaultBookmarks() {
        const defaultBookmarks = [
            { url: 'https://www.google.com', title: 'Google', folder: 'Search Engines' },
            { url: 'https://www.github.com', title: 'GitHub', folder: 'Development' },
            { url: 'https://stackoverflow.com', title: 'Stack Overflow', folder: 'Development' },
            { url: 'https://www.youtube.com', title: 'YouTube', folder: 'Entertainment' },
            { url: 'https://www.reddit.com', title: 'Reddit', folder: 'Social' },
            { url: 'https://www.wikipedia.org', title: 'Wikipedia', folder: 'Reference' },
            { url: 'https://www.duckduckgo.com', title: 'DuckDuckGo', folder: 'Search Engines' },
            { url: 'https://www.bing.com', title: 'Bing', folder: 'Search Engines' },
            { url: 'https://www.netflix.com', title: 'Netflix', folder: 'Entertainment' },
            { url: 'https://www.amazon.com', title: 'Amazon', folder: 'Shopping' },
            { url: 'https://www.ebay.com', title: 'eBay', folder: 'Shopping' },
            { url: 'https://www.linkedin.com', title: 'LinkedIn', folder: 'Social' },
            { url: 'https://twitter.com', title: 'Twitter', folder: 'Social' },
            { url: 'https://www.instagram.com', title: 'Instagram', folder: 'Social' },
            { url: 'https://www.facebook.com', title: 'Facebook', folder: 'Social' },
            { url: 'https://www.codepen.io', title: 'CodePen', folder: 'Development' },
            { url: 'https://www.freecodecamp.org', title: 'freeCodeCamp', folder: 'Learning' },
            { url: 'https://www.udemy.com', title: 'Udemy', folder: 'Learning' },
            { url: 'https://www.coursera.org', title: 'Coursera', folder: 'Learning' },
            { url: 'https://www.khanacademy.org', title: 'Khan Academy', folder: 'Learning' }
        ];
        
        defaultBookmarks.forEach(bookmark => {
            this.addBookmark(bookmark.url, bookmark.title, bookmark.folder);
        });
    }
    
    // Handle window resize
    handleResize() {
        // Update any responsive elements here if needed
        console.log('Window resized');
    }
    
    // Initialize the browser when DOM is loaded
    static init() {
        document.addEventListener('DOMContentLoaded', () => {
            window.browser = new MyBrowser();
        });
    }
}

// Initialize the browser
MyBrowser.init();
