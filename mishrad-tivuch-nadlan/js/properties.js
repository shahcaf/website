// DOM Elements
const filtersForm = document.getElementById('filters-form');
const propertiesGrid = document.querySelector('.properties-grid');
const loadingIndicator = document.getElementById('loading-indicator');
const noResults = document.getElementById('no-results');
const propertyCount = document.getElementById('property-count');

// State
let properties = [];
let filters = {
    type: 'all',
    location: 'all',
    minPrice: '',
    maxPrice: '',
    bedrooms: '',
    featured: false,
    search: ''
};

// Initialize the properties page
async function initPropertiesPage() {
    setupEventListeners();
    await loadProperties();
    setupFilterPresets();
}

// Set up event listeners
function setupEventListeners() {
    // Form submission
    if (filtersForm) {
        filtersForm.addEventListener('submit', handleFilterSubmit);
        filtersForm.addEventListener('reset', handleFilterReset);
        
        // Real-time filter updates
        const filterInputs = filtersForm.querySelectorAll('input, select');
        filterInputs.forEach(input => {
            input.addEventListener('change', handleFilterChange);
        });
    }

    // Search input
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        let searchTimeout;
        searchInput.addEventListener('input', (e) => {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                filters.search = e.target.value.trim().toLowerCase();
                applyFilters();
            }, 300);
        });
    }
}

// Load properties from the API
async function loadProperties() {
    try {
        showLoading(true);
        
        // In a real app, this would be a fetch to your API
        // const response = await fetch('/api/properties');
        // const data = await response.json();
        // properties = data.data || [];
        
        // For now, we'll use the imported properties
        const response = await fetch('/api/properties');
        const data = await response.json();
        properties = data.data || [];
        
        renderProperties(properties);
        updatePropertyCount(properties.length);
    } catch (error) {
        console.error('Error loading properties:', error);
        showError('Failed to load properties. Please try again later.');
    } finally {
        showLoading(false);
    }
}

// Render properties to the grid
function renderProperties(propertiesToRender) {
    if (!propertiesGrid) return;
    
    if (!propertiesToRender || propertiesToRender.length === 0) {
        showNoResults(true);
        propertiesGrid.innerHTML = '';
        return;
    }
    
    showNoResults(false);
    
    const propertiesHTML = propertiesToRender.map(property => `
        <div class="property-card" data-id="${property.id}">
            <div class="property-image">
                <img src="${property.images[0]}" alt="${property.title}" loading="lazy">
                ${property.featured ? '<span class="featured-tag">Featured</span>' : ''}
                <div class="property-price">$${property.price.toLocaleString()}</div>
            </div>
            <div class="property-info">
                <h3>${property.title}</h3>
                <p class="property-location">
                    <i class="fas fa-map-marker-alt"></i> ${property.location}
                </p>
                <div class="property-features">
                    <span><i class="fas fa-bed"></i> ${property.bedrooms} Beds</span>
                    <span><i class="fas fa-bath"></i> ${property.bathrooms} Baths</span>
                    <span><i class="fas fa-vector-square"></i> ${property.area} m²</span>
                </div>
                <div class="property-type">${property.type}</div>
            </div>
        </div>
    `).join('');
    
    propertiesGrid.innerHTML = propertiesHTML;
    
    // Add click event to property cards
    document.querySelectorAll('.property-card').forEach(card => {
        card.addEventListener('click', () => {
            const propertyId = card.getAttribute('data-id');
            window.location.href = `/property.html?id=${propertyId}`;
        });
    });
}

// Handle filter form submission
function handleFilterSubmit(e) {
    e.preventDefault();
    const formData = new FormData(filtersForm);
    
    // Update filters from form data
    filters = {
        type: formData.get('type') || 'all',
        location: formData.get('location') || 'all',
        minPrice: formData.get('minPrice') || '',
        maxPrice: formData.get('maxPrice') || '',
        bedrooms: formData.get('bedrooms') || '',
        featured: formData.get('featured') === 'on',
        search: filters.search // Preserve search filter
    };
    
    applyFilters();
}

// Handle individual filter changes
function handleFilterChange(e) {
    if (e.target.name === 'featured') {
        filters.featured = e.target.checked;
    } else {
        filters[e.target.name] = e.target.value;
    }
    
    // Apply filters after a short delay for better performance
    clearTimeout(window.filterTimeout);
    window.filterTimeout = setTimeout(applyFilters, 300);
}

// Reset all filters
function handleFilterReset() {
    filters = {
        type: 'all',
        location: 'all',
        minPrice: '',
        maxPrice: '',
        bedrooms: '',
        featured: false,
        search: ''
    };
    
    // Clear search input if it exists
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.value = '';
    }
    
    applyFilters();
}

// Apply all active filters
function applyFilters() {
    let filtered = [...properties];
    
    // Apply type filter
    if (filters.type && filters.type !== 'all') {
        filtered = filtered.filter(property => 
            property.type.toLowerCase() === filters.type.toLowerCase()
        );
    }
    
    // Apply location filter
    if (filters.location && filters.location !== 'all') {
        filtered = filtered.filter(property => 
            property.location.toLowerCase().replace(/\s+/g, '-') === filters.location.toLowerCase()
        );
    }
    
    // Apply price range filter
    if (filters.minPrice) {
        filtered = filtered.filter(property => 
            property.price >= Number(filters.minPrice)
        );
    }
    
    if (filters.maxPrice) {
        filtered = filtered.filter(property => 
            property.price <= Number(filters.maxPrice)
        );
    }
    
    // Apply bedrooms filter
    if (filters.bedrooms) {
        filtered = filtered.filter(property => 
            property.bedrooms >= Number(filters.bedrooms)
        );
    }
    
    // Apply featured filter
    if (filters.featured) {
        filtered = filtered.filter(property => property.featured);
    }
    
    // Apply search filter
    if (filters.search) {
        const searchTerm = filters.search.toLowerCase();
        filtered = filtered.filter(property => 
            property.title.toLowerCase().includes(searchTerm) ||
            property.description.toLowerCase().includes(searchTerm) ||
            property.location.toLowerCase().includes(searchTerm) ||
            property.type.toLowerCase().includes(searchTerm)
        );
    }
    
    renderProperties(filtered);
    updatePropertyCount(filtered.length);
    
    // Update URL with filter parameters
    updateURLWithFilters();
}

// Update URL with current filter parameters
function updateURLWithFilters() {
    const params = new URLSearchParams();
    
    if (filters.type && filters.type !== 'all') params.set('type', filters.type);
    if (filters.location && filters.location !== 'all') params.set('location', filters.location);
    if (filters.minPrice) params.set('minPrice', filters.minPrice);
    if (filters.maxPrice) params.set('maxPrice', filters.maxPrice);
    if (filters.bedrooms) params.set('bedrooms', filters.bedrooms);
    if (filters.featured) params.set('featured', 'true');
    if (filters.search) params.set('search', filters.search);
    
    const newUrl = `${window.location.pathname}?${params.toString()}`;
    window.history.pushState({ path: newUrl }, '', newUrl);
}

// Parse URL parameters and apply filters
function setupFilterPresets() {
    const urlParams = new URLSearchParams(window.location.search);
    
    // Update form fields from URL parameters
    if (urlParams.has('type')) {
        filters.type = urlParams.get('type');
        const typeSelect = filtersForm.querySelector('[name="type"]');
        if (typeSelect) typeSelect.value = filters.type;
    }
    
    if (urlParams.has('location')) {
        filters.location = urlParams.get('location');
        const locationSelect = filtersForm.querySelector('[name="location"]');
        if (locationSelect) locationSelect.value = filters.location;
    }
    
    if (urlParams.has('minPrice')) {
        filters.minPrice = urlParams.get('minPrice');
        const minPriceInput = filtersForm.querySelector('[name="minPrice"]');
        if (minPriceInput) minPriceInput.value = filters.minPrice;
    }
    
    if (urlParams.has('maxPrice')) {
        filters.maxPrice = urlParams.get('maxPrice');
        const maxPriceInput = filtersForm.querySelector('[name="maxPrice"]');
        if (maxPriceInput) maxPriceInput.value = filters.maxPrice;
    }
    
    if (urlParams.has('bedrooms')) {
        filters.bedrooms = urlParams.get('bedrooms');
        const bedroomsInput = filtersForm.querySelector('[name="bedrooms"]');
        if (bedroomsInput) bedroomsInput.value = filters.bedrooms;
    }
    
    if (urlParams.has('featured')) {
        filters.featured = urlParams.get('featured') === 'true';
        const featuredInput = filtersForm.querySelector('[name="featured"]');
        if (featuredInput) featuredInput.checked = filters.featured;
    }
    
    if (urlParams.has('search')) {
        filters.search = urlParams.get('search').toLowerCase();
        const searchInput = document.getElementById('search-input');
        if (searchInput) searchInput.value = filters.search;
    }
    
    // Apply filters if any parameters are present
    if (urlParams.toString()) {
        applyFilters();
    }
}

// Update property count display
function updatePropertyCount(count) {
    if (!propertyCount) return;
    
    propertyCount.textContent = `${count} ${count === 1 ? 'property' : 'properties'} found`;
    propertyCount.style.display = 'block';
}

// Show/hide loading indicator
function showLoading(show) {
    if (loadingIndicator) {
        loadingIndicator.style.display = show ? 'block' : 'none';
    }
}

// Show/hide no results message
function showNoResults(show) {
    if (noResults) {
        noResults.style.display = show ? 'block' : 'none';
    }
}

// Show error message
function showError(message) {
    // You can implement a more sophisticated error display
    console.error(message);
    alert(message);
}

// Initialize the properties page when the DOM is loaded
document.addEventListener('DOMContentLoaded', initPropertiesPage);

// Handle browser back/forward buttons
window.addEventListener('popstate', () => {
    setupFilterPresets();
});
