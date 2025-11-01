const baseUrl = "https://api.frankfurter.app/latest";

const selects = document.querySelectorAll(".container select");

const btn = document.querySelector("button");
const fromCurrency = document.querySelector(".from-currency");
const toCurrency = document.querySelector(".to-currency");
const msg = document.querySelector(".msg");

for (let select of selects) {
  for (code in countryList) {
    let newOpt = document.createElement("option");
    newOpt.innerText = code;
    newOpt.value = code;

    if (select.classList.contains("from-currency") && code === "USD") {
      newOpt.selected = true;
    } else if (select.classList.contains("to-currency") && code === "EUR") {
      newOpt.selected = true;
    }
    select.append(newOpt);
  }
  select.addEventListener("change", (evt) => {
    updateFlag(evt.target);
  });
}
const updateFlag = (element) => {
  let currCode = element.value;
  let countryCode = countryList[currCode];
  let imgTag = element.parentElement.querySelector("img");
  let newImg = `https://flagcdn.com/48x36/${countryCode.toLowerCase()}.png`;
  imgTag.src = newImg;
};

const updateExchangeRate = async () => {
  let amnt = document.querySelector("input");

  let amntVal = amnt.value;

  if (amntVal === "" || amntVal <= 0) {
    msg.innerText = "Please enter a valid amount";
    return;
  }

  let url = `${baseUrl}?amount=${amntVal}&from=${fromCurrency.value}&to=${toCurrency.value}`;
  let response = await fetch(url);
  let data = await response.json();
  let rate = data.rates[toCurrency.value];

  let finalAmount = rate;

  msg.innerText = `${amntVal} ${fromCurrency.value} = ${rate} ${toCurrency.value}`;
};

btn.addEventListener("click", (evt) => {
  evt.preventDefault();
  updateExchangeRate();
});
