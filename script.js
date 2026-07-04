// ===========================
// FinTrack Pro - Part 1
// ===========================

const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");

const text = document.getElementById("text");
const amount = document.getElementById("amount");
const type = document.getElementById("type");

const addBtn = document.getElementById("addBtn");
const transactionList = document.getElementById("transactionList");

const currency = document.getElementById("currency");
const username = document.getElementById("username");
const saveProfile = document.getElementById("saveProfile");

const themeBtn = document.getElementById("themeBtn");
const resetBtn = document.getElementById("resetBtn");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

let profile = JSON.parse(localStorage.getItem("profile")) || {
    name: "",
    currency: "$"
};

username.value = profile.name;
currency.value = profile.currency;

// ---------------------------
// Save Profile
// ---------------------------

saveProfile.addEventListener("click", () => {

    profile = {
        name: username.value,
        currency: currency.value
    };

    localStorage.setItem(
        "profile",
        JSON.stringify(profile)
    );

    updateUI();

    alert("Profile Saved Successfully!");

});

// ---------------------------
// Add Transaction
// ---------------------------

addBtn.addEventListener("click", () => {

    if (
        text.value.trim() === "" ||
        amount.value === ""
    ) {

        alert("Please fill all fields.");
        return;

    }

    const transaction = {

        id: Date.now(),

        text: text.value,

        amount: Number(amount.value),

        type: type.value

    };

    transactions.push(transaction);

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

    text.value = "";
    amount.value = "";

    updateUI();

});

// ---------------------------
// Delete Transaction
// ---------------------------

function deleteTransaction(id){

    transactions = transactions.filter(
        item => item.id !== id
    );

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

    updateUI();

}

// ---------------------------
// Update Cards
// ---------------------------

function updateUI(){

    transactionList.innerHTML = "";

    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach(item=>{

        if(item.type==="income"){

            totalIncome += item.amount;

        }else{

            totalExpense += item.amount;

        }

        const li = document.createElement("li");

        li.innerHTML = `

        <span>

        ${item.text}

        (${item.type})

        </span>

        <span>

        ${profile.currency}${item.amount}

        <button onclick="deleteTransaction(${item.id})">

        Delete

        </button>

        </span>

        `;

        transactionList.appendChild(li);

    });

    income.innerText =
        profile.currency + totalIncome;

    expense.innerText =
        profile.currency + totalExpense;

    balance.innerText =
        profile.currency +
        (totalIncome-totalExpense);

    updateChart();

}