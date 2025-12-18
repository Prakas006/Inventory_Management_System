function updateAccess() {
    let role = document.getElementById("userRole").value;

    document.getElementById("adminPanel").style.display = role === "Admin" ? "block" : "none";
    document.getElementById("managerPanel").style.display = role === "Manager" ? "block" : "none";
    document.getElementById("staffPanel").style.display = role === "Staff" ? "block" : "none";
}

// Set initial state
window.onload = updateAccess;