// comon function for every getEelme

function getValueFromInput(id) {
    const input = document.getElementById(id);
    const value = input.value;
    return value
}





function showOnly(id) {
    // id ke dorlam
    const addMoney = document.getElementById("add-money");
    const cashOut = document.getElementById("cash-out");
    const transfer = document.getElementById("transfer");
    const getBonus = document.getElementById("get-bonus");
    const payBill = document.getElementById("pay-bill");
    const latestPayment = document.getElementById("latest-payment");
    const transactions = document.getElementById("transation-historey");
    
    // sob id ke ke hidden class add korbo

    transactions.classList.add("hidden");
    addMoney.classList.add("hidden");
    cashOut.classList.add("hidden");
    transfer.classList.add("hidden");
   getBonus.classList.add("hidden");
    payBill.classList.add("hidden");
    latestPayment.classList.add("hidden");


    const selected = document.getElementById(id);
    selected.classList.remove("hidden")


}