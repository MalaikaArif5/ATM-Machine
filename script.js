// Simple account data
let account = {
  number: "123456",
  pin: "1234",
  name: "Malaikah Arif",
  balance: 1000,
  history: [] // to store transactions
};

// DOM elements
const loginScreen = document.getElementById("login-screen");
const menuScreen = document.getElementById("menu-screen");
const loginMsg = document.getElementById("login-msg");
const welcome = document.getElementById("welcome");
const output = document.getElementById("output");
const historyBox = document.getElementById("history");

document.getElementById("loginBtn").addEventListener("click", () => {
  const acc = document.getElementById("account").value.trim();
  const pin = document.getElementById("pin").value.trim();

  if (acc === account.number && pin === account.pin) {
    loginScreen.classList.add("hidden");
    menuScreen.classList.remove("hidden");
    welcome.textContent = "Welcome, " + account.name;
    output.innerHTML = "";
    renderHistory();
  } else {
    loginMsg.textContent = "Invalid account or PIN";
  }
});

function showBalance() {
  output.innerHTML = "<p>Balance: $" + account.balance + "</p>";
}

function deposit() {
  let amount = Number(document.getElementById("deposit-amount").value);
  if (amount > 0) {
    account.balance += amount;
    account.history.unshift({ type: "Deposit", amount, date: new Date().toLocaleString() });
    output.innerHTML = "<p>Deposited $" + amount + "<br>New Balance: $" + account.balance + "</p>";
    document.getElementById("deposit-amount").value = "";
    renderHistory();
  } else {
    output.innerHTML = "<p style='color:red'>Invalid deposit amount</p>";
  }
}

function withdraw() {
  let amount = Number(document.getElementById("withdraw-amount").value);
  if (amount > 0 && amount <= account.balance) {
    account.balance -= amount;
    account.history.unshift({ type: "Withdraw", amount, date: new Date().toLocaleString() });
    output.innerHTML = "<p>Withdrawn $" + amount + "<br>New Balance: $" + account.balance + "</p>";
    document.getElementById("withdraw-amount").value = "";
    renderHistory();
  } else {
    output.innerHTML = "<p style='color:red'>Invalid or insufficient balance</p>";
  }
}

function logout() {
  menuScreen.classList.add("hidden");
  loginScreen.classList.remove("hidden");
  document.getElementById("account").value = "";
  document.getElementById("pin").value = "";
  loginMsg.textContent = "You have logged out.";
}

function renderHistory() {
  historyBox.innerHTML = "";
  if (account.history.length === 0) {
    historyBox.innerHTML = "<p>No transactions yet.</p>";
    return;
  }
  account.history.forEach(tx => {
    let div = document.createElement("div");
    div.className = "tx";
    div.textContent = `${tx.date} — ${tx.type}: $${tx.amount}`;
    historyBox.appendChild(div);
  });
}
