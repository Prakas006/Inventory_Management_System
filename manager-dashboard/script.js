// Theme Toggle Functionality
document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('darkMode');
    
    if (savedTheme === 'enabled') {
        body.classList.add('dark-mode');
        if (themeToggle) themeToggle.checked = true;
    }
    
    // Toggle theme when switch is clicked
    if (themeToggle) {
        themeToggle.addEventListener('change', () => {
            body.classList.toggle('dark-mode');
            
            // Save preference to localStorage
            if (body.classList.contains('dark-mode')) {
                localStorage.setItem('darkMode', 'enabled');
            } else {
                localStorage.setItem('darkMode', 'disabled');
            }
        });
    }
    
    // Mobile menu toggle
    const mobileToggle = document.getElementById('mobile-toggle');
    const sidebar = document.querySelector('.sidebar');
    
    if (mobileToggle && sidebar) {
        mobileToggle.addEventListener('click', () => {
            sidebar.classList.toggle('open');
        });
        
        // Close sidebar when clicking outside
        document.addEventListener('click', (e) => {
            if (!sidebar.contains(e.target) && !mobileToggle.contains(e.target) && sidebar.classList.contains('open')) {
                sidebar.classList.remove('open');
            }
        });
    }
    
    // User profile dropdown functionality
    const userProfile = document.querySelector('.user-profile');
    
    if (userProfile) {
        userProfile.addEventListener('click', () => {
            // Add dropdown functionality here
            console.log('User profile clicked');
        });
    }
    
    // Notifications functionality
    const notifications = document.querySelector('.notifications');
    
    if (notifications) {
        notifications.addEventListener('click', () => {
            // Add notifications dropdown functionality here
            console.log('Notifications clicked');
        });
    }
    
    // Simulate data updates for dashboard stats
    function updateDashboardStats() {
        // This would normally fetch data from your backend
        console.log('Updating dashboard stats...');
        
        // Update inventory numbers with random changes
        const stats = document.querySelectorAll('.stat-card-info p');
        const trends = document.querySelectorAll('.trend');
        
        if (stats.length > 0) {
            // Simulate random data changes for the first stat card (Total Inventory)
            simulateStatChange(stats[0], trends[0], 0.5, 10); // Smaller changes for inventory
            
            // Simulate random data changes for the second stat card (Pending Orders)
            simulateStatChange(stats[1], trends[1], 2, 1); // More volatile for orders
            
            // Simulate random data changes for the third stat card (Restock Needed)
            simulateStatChange(stats[2], trends[2], 5, 1); // More volatile for restock needed
            
            // Simulate random data changes for the fourth stat card (Staff Performance)
            simulateStatChange(stats[3], trends[3], 0.5, 1, '%'); // Small changes for performance
        }
    }
    
    function simulateStatChange(statElement, trendElement, volatility, minChange, suffix = '') {
        if (!statElement || !trendElement) return;
        
        let currentValue = parseFloat(statElement.textContent.replace(/[$,%]/g, ''));
        if (isNaN(currentValue)) return;
        
        // Generate a random change with the given volatility
        const randomChange = (Math.random() * volatility * 2 - volatility) * minChange;
        const newValue = Math.max(0, currentValue + randomChange);
        
        // Format the new value based on whether it has a suffix
        if (suffix === '%') {
            statElement.textContent = newValue.toFixed(1) + '%';
        } else {
            statElement.textContent = Math.round(newValue).toLocaleString();
        }
        
        // Update trend indicator
        const percentChange = (randomChange / currentValue * 100).toFixed(1);
        if (randomChange >= 0) {
            trendElement.innerHTML = `<i class="fas fa-arrow-up"></i> ${Math.abs(percentChange)}%`;
            trendElement.classList.remove('down');
            trendElement.classList.add('up');
        } else {
            trendElement.innerHTML = `<i class="fas fa-arrow-down"></i> ${Math.abs(percentChange)}%`;
            trendElement.classList.remove('up');
            trendElement.classList.add('down');
        }
    }
    
    // Update dashboard stats periodically if we're on the dashboard page
    if (document.querySelector('.dashboard-content')) {
        // Initial update
        setTimeout(updateDashboardStats, 5000);
        
        // Periodic updates
        setInterval(updateDashboardStats, 30000); // Every 30 seconds
    }
    
    // Handle form submissions
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Form submitted successfully!');
        });
    });
    
    // Action buttons functionality (for tables with action buttons)
    const actionButtons = document.querySelectorAll('.actions-btn');
    actionButtons.forEach(button => {
        button.addEventListener('click', function() {
            alert('Action button clicked. This would show a dropdown menu in a production environment.');
        });
    });
    
    // Handle tab switching in settings and other tabbed interfaces
    const tabLinks = document.querySelectorAll('.settings-nav a, .order-tab');
    tabLinks.forEach(tab => {
        tab.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all tabs in the same container
            const tabContainer = this.closest('ul') || this.parentElement.parentElement;
            const tabs = tabContainer.querySelectorAll('a, .order-tab');
            tabs.forEach(t => t.classList.remove('active'));
            
            // Add active class to clicked tab
            this.classList.add('active');
            
            // In a real app, you would show/hide the corresponding content here
        });
    });
    
    // Chart option selection
    const chartOptions = document.querySelectorAll('.chart-option');
    chartOptions.forEach(option => {
        option.addEventListener('click', function() {
            // Remove active class from all options in the same container
            const optionsContainer = this.parentElement;
            const options = optionsContainer.querySelectorAll('.chart-option');
            options.forEach(o => o.classList.remove('active'));
            
            // Add active class to clicked option
            this.classList.add('active');
            
            // In a real app, you would update the chart data here
        });
    });
}); 