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
    
    // Simulate loading real-time data
    function updateDashboardData() {
        // This would normally fetch data from your backend
        console.log('Updating dashboard data...');
        
        // Simulate random data changes for the stats
        const stats = document.querySelectorAll('.stat-card-info p');
        const trends = document.querySelectorAll('.trend');
        
        if (stats.length > 0) {
            // Update products count
            const randomChange = Math.floor(Math.random() * 10) - 5;
            const currentProducts = parseInt(stats[0].textContent.replace(/,/g, ''));
            const newProducts = currentProducts + randomChange;
            stats[0].textContent = newProducts.toLocaleString();
            
            // Update trend indicator
            if (randomChange >= 0) {
                trends[0].innerHTML = `<i class="fas fa-arrow-up"></i> ${(randomChange / currentProducts * 100).toFixed(1)}%`;
                trends[0].classList.remove('down');
                trends[0].classList.add('up');
            } else {
                trends[0].innerHTML = `<i class="fas fa-arrow-down"></i> ${(Math.abs(randomChange) / currentProducts * 100).toFixed(1)}%`;
                trends[0].classList.remove('up');
                trends[0].classList.add('down');
            }
        }
    }
    
    // Update dashboard data every 30 seconds
    setInterval(updateDashboardData, 30000);
});
