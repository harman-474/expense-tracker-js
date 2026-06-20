const expenseForm = document.querySelector("#expenseForm");
const expenseName = document.querySelector("#expenseName");
const expenseAmount = document.querySelector("#expenseAmount");
const expenseList = document.querySelector("#expenseList");
const totalSpending = document.querySelector("#totalSpending");
const expenseCategory = document.querySelector("#expenseCategory")
const categoryTotals = document.querySelector("#categoryTotals");

let expenses = [];
let editIndex = null;

function renderExpenses(){
    expenseList.innerHTML = "";
    if(expenses.length === 0){
        expenseList.innerHTML = "<p>No expenses yet.</p>";
        updateTotal();
        updateCategoryTotals();
        return;
    }
    for(const [index,expense] of expenses.entries()){
        expenseList.innerHTML += `
        <div class="expense-item">
            <h3>${expense.name}</h3>
            <p>Category: ${expense.category}</p>
            <p>Amount: ₹${expense.amount}</p>
            <button class="edit-btn" data-index="${index}">
            Edit
            </button>
            <button class="delete-btn" data-index="${index}">
            Delete
            </button>
        </div>
        `;
    }
    updateTotal();
    updateCategoryTotals();
}

function updateTotal(){
    let total = 0;

    for(const expense of expenses){
        total += Number(expense.amount);
    }

    totalSpending.textContent = `Total Spending: ₹${total}`;
}

function updateCategoryTotals(){
    const totals = {};
    for(const expense of expenses){
        if(!totals[expense.category]){
            totals[expense.category] = 0;
        }
        totals[expense.category] += Number(expense.amount);
    }
    categoryTotals.innerHTML = "";
    for(const category in totals){
        categoryTotals.innerHTML += `<p>${category}: ₹${totals[category]}</p>`;
    }
}

function saveExpenses(){
    localStorage.setItem("expenses",JSON.stringify(expenses));
}

function loadExpenses(){
    const savedExpenses = localStorage.getItem("expenses");
    if(savedExpenses){
        expenses = JSON.parse(savedExpenses);
        renderExpenses();
    }
}

expenseList.addEventListener("click",function(event){
    if(event.target.classList.contains("delete-btn")){
        const index = event.target.dataset.index;
        expenses.splice(index,1);
        saveExpenses();
        renderExpenses();
    }
    if(event.target.classList.contains("edit-btn")){
        const index = event.target.dataset.index;

        expenseName.value = expenses[index].name;
        expenseAmount.value = expenses[index].amount;
        expenseCategory.value = expenses[index].category;

        editIndex = index;

    }
});

expenseForm.addEventListener("submit",function(event){
    event.preventDefault();

    const name = expenseName.value;
    const amount = expenseAmount.value;
    const category = expenseCategory.value;

    if(name === "" || amount === ""){
        return;
    }

    if(editIndex !== null){
        expenses[editIndex] = {
            name: name,
            amount: amount,
            category: category
        };
        editIndex = null;
    }
    else{ 
        const expense = {
            name: name,
            amount: amount,
            category: category
        };
        expenses.push(expense);
    }


    saveExpenses();
    renderExpenses();

    expenseName.value = "";
    expenseAmount.value = "";

    console.log(expenses);
});
loadExpenses();