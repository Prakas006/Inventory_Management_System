function showContent(section) {
    let content = document.getElementById("content");

    if (section === "processSales") {
        content.innerHTML = `
            <h3>🛒 Process Sales Transactions</h3>
            
            <label>Product Name:</label>
            <input type="text" id="productName" placeholder="Enter product name">
            
            <label>Quantity:</label>
            <input type="number" id="quantity" placeholder="Enter quantity">
            
            <label>Price ($):</label>
            <input type="number" id="price" placeholder="Enter price">
            
            <button onclick="processSale()">✅ Confirm Sale</button>
            <p id="saleResult"></p>
        `;
    }
}

function processSale() {
    let productName = document.getElementById("productName").value;
    let quantity = document.getElementById("quantity").value;
    let price = document.getElementById("price").value;

    if (productName && quantity && price) {
        let total = quantity * price;
        document.getElementById("saleResult").innerHTML = 
            `<b>Sale Processed:</b> ${quantity} × ${productName} = $${total}`;
    } else {
        document.getElementById("saleResult").innerHTML = 
            `<span style="color:red;">Please fill all fields!</span>`;
    }
}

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
    
    // Simulate sales data updates
    function updateSalesData() {
        // This would normally fetch data from your backend
        console.log('Updating sales data...');
        
        // Simulate random data changes for the sales stats
        const stats = document.querySelectorAll('.stat-card-info p');
        const trends = document.querySelectorAll('.trend');
        
        if (stats.length > 0) {
            // Update today's sales
            const currentSales = parseFloat(stats[0].textContent.replace(/[$,]/g, ''));
            const randomChange = Math.random() * 100 - 40; // Random value between -40 and 60
            const newSales = currentSales + randomChange;
            stats[0].textContent = '$' + newSales.toLocaleString(undefined, {minimumFractionDigits: 0, maximumFractionDigits: 0});
            
            // Update trend indicator
            if (randomChange >= 0) {
                trends[0].innerHTML = `<i class="fas fa-arrow-up"></i> ${(randomChange / currentSales * 100).toFixed(1)}%`;
                trends[0].classList.remove('down');
                trends[0].classList.add('up');
            } else {
                trends[0].innerHTML = `<i class="fas fa-arrow-down"></i> ${(Math.abs(randomChange) / currentSales * 100).toFixed(1)}%`;
                trends[0].classList.remove('up');
                trends[0].classList.add('down');
            }
        }
    }
    
    // Update sales data every 30 seconds
    setInterval(updateSalesData, 30000);
});