const url = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/" // old api

const dropdownSelects = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurrency = document.querySelector("#fromCurrency");
const toCurrency = document.querySelector("#toCurrency");
const msg = document.querySelector(".msg");
const errorMsg = document.querySelector(".errorMsg");

// for (mango in countryList) {
//     console.log(mango, countryList[mango]);
// }

for (let selects of dropdownSelects) { // "let of" deals with values, whereas "let in" deals with keys not keyvalues
    for (let currency in countryList) {
        let newOption = document.createElement("option");
        newOption.innerText = currency;
        newOption.value = currency;
        if (selects.id === "fromCurrency" && currency === "USD") {
            newOption.selected = "selected"; // How this is working?
        }
        else if (selects.id === "toCurrency" && currency === "BDT") {
            newOption.selected = "true"; // How this is working?
        }
        selects.append(newOption); // append adds a single new element at the last of a list 
    }
    selects.addEventListener("change", (event) => {
        updateFlag(event.target); // here, event.target brings selects[0], selects[1]
    });
}

function updateFlag(element) {
    // console.log(element);
    let currencyCode = element.value;
    let countryCode = countryList[currencyCode];
    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newSrc;
}

btn.addEventListener("click", async (event) => {
    event.preventDefault();
    const amount = document.querySelector(".amount input");
    let amountVal = Number(amount.value);
    if (amountVal < 0) {
        errorMsg.style.visibility = "visible"; // i want to show under input section with , how to do it ?
        msg.innerText = `0 ${fromCurrency.value} = 0 ${toCurrency.value}`;
    }

    else {
        errorMsg.style.visibility = "hidden";
        // console.log(fromCurrency.value);
        // console.log(toCurrency.value);
        let presentCurrency = fromCurrency.value.toLowerCase();
        let URL = `${url}${presentCurrency}.json`;
        // console.log(URL);
        let response = await fetch(URL);
        // console.log(response);
        let data = await response.json();
        // console.log(data);
        let rate = data[presentCurrency][toCurrency.value.toLowerCase()]; // like 2D array
        // console.log(rate);

        let finalVal = rate * amountVal;
        // console.log(finalVal);
        msg.innerText = `${amountVal} ${fromCurrency.value} = ${finalVal} ${toCurrency.value}`;
    }
})