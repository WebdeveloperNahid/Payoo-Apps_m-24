   

document.getElementById("btn-login").addEventListener('click',function(){
    const agentNumber = getValueFromInput("agent-number");
    console.log(agentNumber);

    const inputAmount = getValueFromInput("input-amount");
    console.log(inputAmount);
    
    
// Current Balance --
    const availableBalance = document.getElementById("available-balance");
    const firstBalance = availableBalance.innerText;
    console.log(firstBalance);

    const newBalance = Number(firstBalance) - Number(inputAmount)
    console.log(newBalance);
    if(newBalance < 0) {
        alert("invalid amount")
    }

    const pinNumber = getValueFromInput("input-pin");
    console.log(pinNumber);
    if(pinNumber.length == 4){
        availableBalance.innerText = newBalance;
    }else {
        alert("invalid pin")

    }

})


// document.getElementById("btn-login").addEventListener("click",function(){
//     const agentNumber = document.getElementById("agent-number");
//     const number = agentNumber.value;
//     console.log(number);

//     const inputAmount = document.getElementById("input-amount");
//     const amount = inputAmount.value;
//     console.log(amount);

    

//     const availableBalance = document.getElementById("available-balance");
//     const balance = availableBalance.innerText;
//     console.log(balance);

//     const cashOutBalance = Number(balance) - Number(amount);
//     const newBalance = cashOutBalance;
//     console.log(newBalance);
//        if(newBalance < 0) {
//         alert("Invalid amount")
//         return;
//        }

//     const inputPin = document.getElementById("input-pin");
//     const pin = inputPin.value;
//     console.log(pin);
//     if(pin.length == 4) {
//         availableBalance.innerText = newBalance
//     }
//     else{
//         alert("invalid pin")
//         return;
//     }
// })