// Function to toggle dark mode
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    // Save preference to localStorage
    if (document.body.classList.contains('dark-mode')) {
        localStorage.setItem('darkMode', 'enabled');
    } else {
        localStorage.setItem('darkMode', 'disabled');
    }
}

// Check for saved theme preference
document.addEventListener('DOMContentLoaded', () => {
    // Check for saved theme preference
    const darkMode = localStorage.getItem('darkMode');
    const themeSwitch = document.getElementById('theme-switch');
    
    if (darkMode === 'enabled') {
        document.body.classList.add('dark-mode');
        if (themeSwitch) themeSwitch.checked = true;
    }
    
    // Add event listener to theme toggle
    if (themeSwitch) {
        themeSwitch.addEventListener('change', toggleDarkMode);
    }
});

// Handle form submission for login
document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault();
    
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const role = document.getElementById("role").value;
    const errorMessage = document.getElementById("errorMessage");
    const loginButton = document.querySelector("button[type='submit']");
    
    // Simple client-side validation
    if (!username || !password || !role) {
        errorMessage.textContent = "Please fill in all fields";
        return;
    }
    
    // Show loading state
    loginButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Logging in...';
    loginButton.disabled = true;
    
    // Save login info if remember me is checked
    if (document.getElementById("remember").checked) {
        localStorage.setItem('savedUsername', username);
        localStorage.setItem('savedRole', role);
    } else {
        localStorage.removeItem('savedUsername');
        localStorage.removeItem('savedRole');
    }
    
    // Simulate loading delay
    setTimeout(() => {
        // Redirect based on the role (without backend check)
        if (role === "admin") {
            window.location.href = "admin-dashboard/admin-dashboard.html";
        } else if (role === "manager") {
            window.location.href = "manager-dashboard/manager-dashboard.html";
        } else {
            window.location.href = "sales-dashboard/sales-dashboard.html";
        }
    }, 1000); // 1 second delay for loading effect
});

// Fill in saved username and role if available
window.addEventListener('load', () => {
    const savedUsername = localStorage.getItem('savedUsername');
    const savedRole = localStorage.getItem('savedRole');
    
    if (savedUsername) {
        document.getElementById("username").value = savedUsername;
        document.getElementById("remember").checked = true;
    }
    
    if (savedRole) {
        document.getElementById("role").value = savedRole;
    }
    
    // Add focus effect for inputs
    const inputs = document.querySelectorAll('input, select');
    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.parentElement.classList.add('focused');
        });
        input.addEventListener('blur', () => {
            input.parentElement.classList.remove('focused');
        });
    });
});
