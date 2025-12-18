document.getElementById("userForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let userName = document.getElementById("userName").value;
    let userEmail = document.getElementById("userEmail").value;
    let userRole = document.getElementById("userRole").value;

    let table = document.getElementById("userTable");
    let row = table.insertRow();

    row.innerHTML = `
        <td>${userName}</td>
        <td>${userEmail}</td>
        <td>${userRole}</td>
        <td><button class="delete" onclick="deleteRow(this)">Delete</button></td>
    `;

    document.getElementById("userForm").reset();
});

function deleteRow(btn) {
    let row = btn.parentNode.parentNode;
    row.parentNode.removeChild(row);
}