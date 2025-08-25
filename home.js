const validPin = 1234;
const validBonusCoupon = "get100";
const transactionData = [];

// function to get input values
function getInputValueNumbers(id) {
  const inputField = document.getElementById(id);
  const inputFieldValue = inputField.value;
  const inputFieldValueNumber = parseInt(inputFieldValue);

  return inputFieldValueNumber;
}

function getInputValue(id) {
  const inputField = document.getElementById(id);
  const inputFieldValue = inputField.value;
  return inputFieldValue;
}

// function to get innerText
function getInnerText(id) {
  const element = document.getElementById(id);
  const elementValue = element.innerText;
  const elementValueNumber = parseInt(elementValue);

  return elementValueNumber;
}

// function to set innerText
function setInnerText(value) {
  const availableBalanceElement = document.getElementById('available-balance');
  availableBalanceElement.innerText = value;
}

// function to toggle
function handleToggle(id) {
  const forms = document.getElementsByClassName('form');
  for (let form of forms) {
    form.style.display = 'none';
  }
  document.getElementById(id).style.display = 'block';
}

// function to toggle button
function handleToggleButton(id) {
  const formBtns = document.getElementsByClassName('form-btn');

  for (let btn of formBtns) {
    btn.classList.remove('border-[#0874f2]', 'bg-[#0874f20d]');
    btn.classList.add('border-gray-300');
  }

  document.getElementById(id).classList.remove("border-gray-300");

  document.getElementById(id).classList.add('border-[#0874f2]', 'bg-[#0874f20d]');
}



//log out feature
document.getElementById('log-out-btn').addEventListener('click', function(){
  window.location.href = './index.html';
}) 


// add money feature
document.getElementById('add-money-btn').addEventListener('click', function (e) {
  e.preventDefault();

  const bank = getInputValue('bank');
  const accountNumber = getInputValue('account-number');
  const amount = getInputValueNumbers("add-amount");
  const pin = getInputValueNumbers("add-pin");

  const availableBalance = getInnerText('available-balance');

  if (accountNumber.length !== 11) {
    alert('Please provide valid account number');
    return;
  }

  if (amount <= 0) {
    alert('Invalid amount');
    return;
  }

  if (pin !== validPin) {
    alert('Please provide valid pin number');
    return;
  }

  const totalNewAvailableBalance = amount + availableBalance;

  setInnerText(totalNewAvailableBalance);

  const data = {
    name: 'Add Money',
    date: new Date().toLocaleTimeString(),
  }

  transactionData.push(data);
})


// cashout money feature
document.getElementById('withdraw-btn').addEventListener('click', function (e) {
  e.preventDefault();

  const amount = getInputValueNumbers("withdraw-amount");
  const availableBalance = getInnerText('available-balance');

  const agentNumber = getInputValue('agent-number');
  const pin = getInputValueNumbers('pin-number');

  if (agentNumber.length !== 11) {
    alert('Please provide valid agent number');
    return;
  }

  if (amount <= 0 || amount > availableBalance) {
    alert('Invalid amount');
    return;
  }

  if (pin !== validPin) {
    alert('Please provide valid pin number');
    return;
  }

  const totalNewAvailableBalance = availableBalance - amount;

  setInnerText(totalNewAvailableBalance);

  const data = {
    name: 'Cash Out',
    date: new Date().toLocaleTimeString(),
  }

  transactionData.push(data);
})


// transfer money feature
document.getElementById('send-now-btn').addEventListener('click', function (e) {
  e.preventDefault();
  const UserAccountNumber = getInputValue('user-account-number');
  const transferAmount = getInputValueNumbers('transfer-amount');
  const pin = getInputValueNumbers('user-pin');

  const availableBalance = getInnerText('available-balance');

  if (UserAccountNumber.length !== 11) {
    alert('Please provide valid account number');
    return;
  }

  if (transferAmount <= 0 || transferAmount > availableBalance) {
    alert('Invalid amount');
    return;
  }

  if (pin !== validPin) {
    alert('Please provide valid pin number');
    return;
  }

  const totalNewAvailableBalance = availableBalance - transferAmount;

  setInnerText(totalNewAvailableBalance);

  const data = {
    name: 'Transfer Money',
    date: new Date().toLocaleTimeString(),
  }

  transactionData.push(data);
})


// get bonus feature
document.getElementById('get-bonus-btn').addEventListener('click', function (e) {
  e.preventDefault();
  const bonusCoupon = getInputValue('bonus-coupon');

  if (bonusCoupon !== validBonusCoupon) {
    alert('Please provide valid coupon');
    return;
  }

  const availableBalance = getInnerText('available-balance');

  const totalNewAvailableBalance = availableBalance + 100;

  setInnerText(totalNewAvailableBalance);

  document.getElementById('get-bonus-btn').setAttribute('disabled', true);

  const data = {
    name: 'Get Bonus',
    date: new Date().toLocaleTimeString(),
  }

  transactionData.push(data);
})


// pay now feature
document.getElementById('pay-now-btn').addEventListener('click', function(e){
  e.preventDefault();

  const billerAccountNumber = getInputValue('biller-account-number');
  const payNowAmount = getInputValueNumbers('pay-now-amount');
  const pin = getInputValueNumbers('pay-now-pin');

  const availableBalance = getInnerText('available-balance');

  if(billerAccountNumber.length !== 11){
    alert('Please provide valid account number');
    return;
  }

  if(payNowAmount <= 0 || payNowAmount > availableBalance){
    alert('Invalid amount');
    return;
  }

  if(pin !== validPin){
    alert('Please provide valid pin');
    return;
  }

  const totalNewAvailableBalance = availableBalance - payNowAmount;

  setInnerText(totalNewAvailableBalance);

  const data = {
    name: 'Pay Bill',
    date: new Date().toLocaleTimeString(),
  }

  transactionData.push(data);
})


// transaction feature
document.getElementById('transaction-button').addEventListener('click', function () {
  const transactionContainer = document.getElementById('transaction-container');
  transactionContainer.innerText = "";

  for (const data of transactionData) {
    const div = document.createElement('div');
    div.innerHTML = `
      <div class="flex justify-between items-center p-3 bg-white rounded-xl mt-3">
          <div class="flex items-center">
            <div class="p-3 rounded-full bg-[#f4f5f7]">
              <img src="./assets/wallet1.png" alt="">
            </div>
            <div class="ml-3">
              <h1>${data.name}</h1>
              <p>${data.date}</p>
            </div>
          </div>

          <i class="fa-solid fa-ellipsis-vertical"></i>
        </div>
    `

    transactionContainer.appendChild(div);
  }
})



// toggle feature
document.getElementById('add-button').addEventListener('click', function () {

  handleToggle('add-money-parent');

  handleToggleButton('add-button');
})


document.getElementById('cash-out-button').addEventListener('click', function () {

  handleToggle('cash-out-parent');

  handleToggleButton('cash-out-button');
})


document.getElementById('transfer-money-button').addEventListener('click', function () {

  handleToggle('transfer-money-parent');

  handleToggleButton('transfer-money-button');
})


document.getElementById('bonus-button').addEventListener('click', function () {

  handleToggle('get-bonus-parent');

  handleToggleButton('bonus-button');
})


document.getElementById('pay-bill-button').addEventListener('click', function () {

  handleToggle('pay-bill-parent');

  handleToggleButton('pay-bill-button');
})


document.getElementById('transaction-button').addEventListener('click', function () {

  handleToggle('transaction-parent');

  handleToggleButton('transaction-button');
})