// inventory.js

// Function to handle product selection and show the size filter
document.getElementById('product-select').addEventListener('change', function() {
    const selectedProduct = this.value;

    // Hide all rows and the table initially
    const inventoryTable = document.getElementById('inventory-table');
    const sizeFilterSection = document.getElementById('size-filter-section');
    
    if (selectedProduct === 'none') {
        inventoryTable.style.display = 'none'; // Hide table
        sizeFilterSection.style.display = 'none'; // Hide size filter
    } else {
        inventoryTable.style.display = 'block'; // Show table
        sizeFilterSection.style.display = 'block'; // Show size filter
        // Show only rows for the selected product
        const allRows = inventoryTable.querySelectorAll('tr');
        allRows.forEach(row => {
            if (row.classList.contains(selectedProduct)) {
                row.style.display = '';
            } else {
                row.style.display = 'none';
            }
        });
    }
});

// Function to handle size filtering
document.getElementById('size-select').addEventListener('change', function() {
    const selectedSize = this.value;
    const rows = document.querySelectorAll('#inventory-table tr');

    rows.forEach(row => {
        const productClass = row.classList[0];
        const sizeClass = row.classList[1];

        if (productClass && sizeClass) {
            if (selectedSize === 'all' || sizeClass.includes(selectedSize)) {
                row.style.display = '';
            } else {
                row.style.display = 'none';
            }
        }
    });
});
