"use strict";

/*
  JavaScript Midterm
  Mini Expense Tracker

  Complete the application using the requirements
  provided in the exam instructions.
*/

// ------------------------------------
// 1. SELECT DOM ELEMENTS
// ------------------------------------
let description = document.getElementById("description");
let amount = document.getElementById("amount");
let category = document.getElementById("category");
let expenseBtn = document.getElementById("add-expense");
let reset = document.getElementById("reset");
let expenseList = document.getElementById("expense-list");
let expenseCnt = document.getElementById("expense-count");
let total = document.getElementById("total");
let budgetMsg = document.getElementById("message");
let statusMsg = document.getElementById("budget-status");
// ------------------------------------
// 2. APPLICATION DATA
// ------------------------------------

// Create an empty array for expenses.
// Create a variable or constant for the budget.
let expenses = [];
const budget = 500;
// ------------------------------------
// 3. FUNCTIONS
// ------------------------------------

// Create a function for adding an expense.
function addExpense() {
    console.log(description.value);
    console.log(Number(amount.value));
    console.log(category.value);

    if (description.value === "") {
        budgetMsg.textContent = "Please enter a description.";
        return;
    }

    if (amount.value === "" || isNaN(Number(amount.value)) || Number(amount.value) <= 0) {
        budgetMsg.textContent = "Please enter a number greater than 0.";
        return;
    }

    budgetMsg.textContent = "";

    let newExpense = {
        description: description.value,
        amount: Number(amount.value),
        category: category.value
    };

    expenses.push(newExpense);

    displayExpenses();
    totalExpenses();
    budgetStatus();

    budgetMsg.textContent = "Expense successfully added.";

    description.value = "";
    amount.value = "";
    category.selectedIndex = 0;
}
// Create a function for displaying expenses.
function displayExpenses() {
    expenseList.innerHTML = "";

    if (expenses.length === 0)
        expenseList.innerHTML = '<p class="empty-message">No expenses have been added yet.</p>';

    for (let i = 0; i < expenses.length; i++) {
        let p = document.createElement("p");

        p.textContent = expenses[i].description + " - " + expenses[i].category + " - " + expenses[i].amount.toFixed(2);

        expenseList.appendChild(p);
    }

    expenseCnt.textContent = expenses.length + " Expenses"
}
// Create a function for calculating the total.
function totalExpenses() {
    let expenseTotal = 0;

    for (let i = 0; i < expenses.length; i++)
        expenseTotal += expenses[i].amount;

    total.textContent = "$" + expenseTotal.toFixed(2);

    return expenseTotal;
}
// Create a function for updating the budget status.
function budgetStatus() {
    if (totalExpenses() <= budget) {
        statusMsg.textContent = "You are under budget.";
        statusMsg.classList.remove("over-budget");
        statusMsg.classList.add("under-budget");
    } else {
        statusMsg.textContent = "You are over budget."
        statusMsg.classList.remove("under-budget");
        statusMsg.classList.add("over-budget");
    }
}
// Create a function for resetting the application.
function resetApplication() {
    expenses = [];

    displayExpenses();
    totalExpenses();
    budgetStatus();

    budgetMsg.textContent = "";

    description.value = "";
    amount.value = "";
    category.selectedIndex = 0;
}
// ------------------------------------
// 4. EVENT LISTENERS
// ------------------------------------

// Add an event listener to the Add Expense button.
expenseBtn.addEventListener("click", addExpense);
// Add an event listener to the Reset button.
reset.addEventListener("click", resetApplication);