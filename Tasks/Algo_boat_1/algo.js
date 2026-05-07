let balance = 1000;
let stockPrice = 100;
let holdings = 0;

function updatePrice() {
    stockPrice = Math.floor(Math.random() * 41) + 80;
    return stockPrice;
}

function decideAction(price) {
    if (price < 90 && balance >= price) {
        return "BUY";
    } else if (price > 110 && holdings > 0) {
        return "SELL";
    } else {
        return "HOLD";
    }
}

function trade(action) {
    if (action === "BUY") {
        balance = balance - stockPrice;
        holdings = holdings + 1;
    } else if (action === "SELL") {
        balance = balance + stockPrice;
        holdings = holdings - 1;
    }
}

function runSimulation() {
    const output = document.getElementById("output");

    balance = 1000;
    stockPrice = 100;
    holdings = 0;
    output.innerHTML = "";

    for (let round = 1; round <= 10; round++) {
        stockPrice = updatePrice();

        let action = decideAction(stockPrice);

        trade(action);

        output.innerHTML += `
            <div class="round">
                Round ${round}: Stock price = ${stockPrice}
                → Action = ${action}
                → Balance = ${balance}
                → Holdings = ${holdings}
            </div>
        `;
    }
}
