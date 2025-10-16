// ======= Constructor Function =======
function Expense(desc, amount, category) {
  this.desc = desc;
  this.amount = parseFloat(amount);
  this.category = category;
}

// Array to store expenses
let expenses = [];

// ======= Add Expense =======
document.getElementById("expenseForm").addEventListener("submit", function (event) {
  event.preventDefault();

  const desc = document.getElementById("desc").value.trim();
  const amount = document.getElementById("amount").value.trim();
  const category = document.getElementById("category").value;

  try {
    // Validation
    if (desc === "" || amount === "" || category === "") {
      throw new Error("⚠️ All fields are required!");
    }
    if (isNaN(amount) || amount <= 0) {
      throw new Error("⚠️ Amount must be a valid number!");
    }

    // Create expense object and push
    const expense = new Expense(desc, amount, category);
    expenses.push(expense);

    // Update UI
    updateTable();
    updateTotal();

    // Clear form
    document.getElementById("expenseForm").reset();

  } catch (error) {
    alert(error.message);
  }
});

// ======= Update Table =======
function updateTable(filteredList = expenses) {
  const tbody = document.querySelector("#expenseTable tbody");
  tbody.innerHTML = "";

  filteredList.forEach((exp, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${exp.desc}</td>
      <td>$${exp.amount.toFixed(2)}</td>
      <td>${exp.category}</td>
      <td><button class="delete-btn" onclick="deleteExpense(${index})">Delete</button></td>
    `;
    tbody.appendChild(row);
  });
}

// ======= Delete Expense =======
function deleteExpense(index) {
  expenses.splice(index, 1);
  updateTable();
  updateTotal();
}

// ======= Update Total =======
function updateTotal() {
  let total = 0;
  for (let exp of expenses) {
    total += exp.amount;
  }
  document.getElementById("total").textContent = `Total: $${total.toFixed(2)}`;
}

// ======= Filter by Category =======
function filterExpenses() {
  const selected = document.getElementById("filter").value;
  if (selected === "All") {
    updateTable(expenses);
  } else {
    const filtered = expenses.filter(exp => exp.category === selected);
    updateTable(filtered);
  }
  updateTotal();
}

// ======= Reset All =======
function resetAll() {
  if (confirm("Are you sure you want to clear all expenses?")) {
    expenses = [];
    updateTable();
    updateTotal();
  }
}
