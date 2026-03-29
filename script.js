async function convertCurrency() {
  let amount = document.getElementById("amount").value;
  let from = document.getElementById("fromCurrency").value;
  let to = document.getElementById("toCurrency").value;

  if (!amount) {
    alert("Enter amount");
    return;
  }

  try {
    let url = `https://api.exchangerate-api.com/v4/latest/${from}`;
    let response = await fetch(url);
    let data = await response.json();

    let result = amount * data.rates[to];

    document.getElementById("result").innerText =
      `${amount} ${from} = ${result.toFixed(2)} ${to}`;
  } catch {
    document.getElementById("result").innerText = "Error fetching data";
  }
}