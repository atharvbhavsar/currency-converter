const fromSelect = document.getElementById("from");
const toSelect = document.getElementById("to");
const amountInput = document.getElementById("amount");
const resultDiv = document.getElementById("result");

const API_URL = "https://v6.exchangerate-api.com/v6/ea6ac49d43de4c5cdf7df8cc/latest/USD";

// Load currency options
async function loadCurrencies() {
  try {
    const res = await fetch(API_URL);
    const data = await res.json();
    const currencyList = Object.keys(data.conversion_rates);

    currencyList.forEach((currency) => {
      const option1 = document.createElement("option");
      option1.value = currency;
      option1.textContent = currency;
      fromSelect.appendChild(option1);

      const option2 = document.createElement("option");
      option2.value = currency;
      option2.textContent = currency;
      toSelect.appendChild(option2);
    });

    fromSelect.value = "USD";
    toSelect.value = "INR";
  } catch (err) {
    resultDiv.textContent = "Failed to load currencies.";
  }
}

// Convert currency
async function convertCurrency() {
  const amount = parseFloat(amountInput.value);
  const from = fromSelect.value;
  const to = toSelect.value;

  if (!amount || isNaN(amount)) {
    resultDiv.textContent = "Enter a valid amount.";
    return;
  }

  try {
    const url = `https://v6.exchangerate-api.com/v6/ea6ac49d43de4c5cdf7df8cc/pair/${from}/${to}`;
    const res = await fetch(url);
    const data = await res.json();

    if (data.result === "success") {
      const rate = data.conversion_rate;
      const total = (rate * amount).toFixed(2);
      resultDiv.textContent = `${amount} ${from} = ${total} ${to}`;
    } else {
      resultDiv.textContent = "Conversion failed.";
    }
  } catch (err) {
    resultDiv.textContent = "Error fetching conversion rate.";
  }
}

loadCurrencies();
