const BASE_URL = "https://api.frankfurter.app/latest";


const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");

for (let select of dropdowns) {
  for (currCode in countryList) {
    let newOption = document.createElement("option");
    newOption.innerText = currCode;
    newOption.value = currCode;
    if (select.name === "from" && currCode === "USD") {
      newOption.selected = "selected";
    } else if (select.name === "to" && currCode === "INR") {
      newOption.selected = "selected";
    }
    select.append(newOption);
  }

  select.addEventListener("change", (evt) => {
    updateFlag(evt.target);
  });
}
const updateExchangeRate = async () => {
  let amount = document.querySelector(".amount input");
  let amtVal = amount.value;
  if (amtVal === "" || amtVal < 1) {
    amtVal = 1;
    amount.value = "1";
  }

  const URL = `${BASE_URL}?amount=${amtVal}&from=${fromCurr.value}&to=${toCurr.value}`;

  try {
    let response = await fetch(URL);

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    let data = await response.json();

    // If API did not return rates
    if (!data.rates || !data.rates[toCurr.value]) {
      throw new Error("Invalid currency code or no data available");
    }

    let rate = data.rates[toCurr.value];
    msg.innerText = `${amtVal} ${fromCurr.value} = ${rate} ${toCurr.value}`;
  } catch (err) {
    console.error("Error fetching exchange rate:", err);
    msg.innerText = "⚠️ Could not fetch exchange rate. Try again.";
  }
};


const updateFlag = (element) => {
  let currCode = element.value;
  let countryCode = countryList[currCode];
  let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
  let img = element.parentElement.querySelector("img");
  img.src = newSrc;
};
btn.addEventListener("click", (evt) => {
  evt.preventDefault();
  updateExchangeRate();

  // Add animation class
  btn.classList.add("btn-animate");

  // Remove it after animation ends (so it can trigger again next click)
  btn.addEventListener("animationend", () => {
    btn.classList.remove("btn-animate");
  }, { once: true });
});


window.addEventListener("load", () => {
  updateExchangeRate();
});