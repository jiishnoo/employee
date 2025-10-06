function add() {
  let name = document.getElementById('name1').value.trim();
  let phone = document.getElementById('phone2').value.trim();

  if (name === "" || phone === "") {
    alert("Please fill out both fields!");
    return;
  }

  let tableBody = document.getElementById("tableBody");
  let row = document.createElement("tr");

  row.innerHTML = `
    <td>${name}</td>
    <td>${phone}</td>
    <td>
      <button class="btn btn-warning btn-sm me-2" onclick="editRow(this)">Edit</button>
      <button class="btn btn-danger btn-sm" onclick="deleteRow(this)">Delete</button>
    </td>
  `;

  tableBody.appendChild(row);

  // clear inputs
  document.getElementById('name1').value = "";
  document.getElementById('phone2').value = "";
}

function deleteRow(button) {
  button.closest("tr").remove();
}

function editRow(button) {
  let row = button.closest("tr");
  let name = row.cells[0].innerText;
  let phone = row.cells[1].innerText;

  document.getElementById("name1").value = name;
  document.getElementById("phone2").value = phone;

  row.remove();
}

function deleteAll() {
  if (confirm("Delete all employee records?")) {
    document.getElementById("tableBody").innerHTML = "";
  }
}

function editAll() {
  alert("This button can be used for bulk edit later!");
}
