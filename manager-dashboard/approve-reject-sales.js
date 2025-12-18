document.addEventListener("DOMContentLoaded", function() {

    // Handle product selection change
    document.getElementById('product-select').addEventListener('change', function() {
        const selectedProduct = this.value;
        const selectedSize = document.getElementById('size-select').value;
        filterTable(selectedProduct, selectedSize);
    });

    // Handle size selection change
    document.getElementById('size-select').addEventListener('change', function() {
        const selectedProduct = document.getElementById('product-select').value;
        const selectedSize = this.value;
        filterTable(selectedProduct, selectedSize);
    });

    // Function to filter the sales order table
    function filterTable(product, size) {
        const table = document.getElementById('sales-order-table');
        const rows = table.querySelectorAll('tr');

        // Hide all rows initially
        rows.forEach(row => {
            row.style.display = 'none';
        });

        // Only show the relevant rows for selected product and size
        rows.forEach(row => {
            if (row.classList.contains(product) && (size === 'none' || row.classList.contains(size))) {
                row.style.display = ''; // Show this row
            }
        });
    }

    // Approve or reject actions (these can be connected to backend later)
    document.querySelectorAll('.approve').forEach(button => {
        button.addEventListener('click', function() {
            // For now, just log the action; later connect this to backend API
            console.log('Approved Order:', this.closest('tr').cells[0].textContent);
            // Implement backend integration here later, e.g., send an AJAX request
        });
    });

    document.querySelectorAll('.reject').forEach(button => {
        button.addEventListener('click', function() {
            // For now, just log the action; later connect this to backend API
            console.log('Rejected Order:', this.closest('tr').cells[0].textContent);
            // Implement backend integration here later, e.g., send an AJAX request
        });
    });
});
