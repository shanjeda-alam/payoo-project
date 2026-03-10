document.getElementById("cashout-btn").addEventListener("click",function(){

  //1.get agent number & validate
  const cashoutNumber = getValueFromInput("cashout-number");

  if(cashoutNumber.length != 11){
     alert("invalid number");
     return;
  }

  //2.get amount
  const cashoutAmount = getValueFromInput("cashout-amount");

  //3.get current balance
  const currentBalance = getBalance();

  //4.calculate new balance
  const newBalance =currentBalance - Number(cashoutAmount);

  if(newBalance < 0){
      alert("invalid amount");
      return;
  }

  const pin = getValueFromInput("cashout-pin");

  if(pin == '1234'){
     alert("cashout successful");
     setBalance(newBalance);
  }else{
     alert("invalid pin");
  }

});


//function for getting input value
function getValueFromInput(id){
    const input = document.getElementById(id);
    const value = input.value;
    console.log(id,value);
    return value;
}

  //document.getElementById("Cashout-btn").addEventListener("click", function () {

    //1.get agent number
    //const CashoutNumberInput = document.getElementById("Cashout-number");
    //const CashoutNumber = CashoutNumberInput.value;
    
    
//console.log(CashoutNumber);

    //2.get amount
    //const CashoutAmountInput = document.getElementById("Cashout-amount");
    //const CashoutAmount = CashoutAmountInput.value;
    //console.log(CashoutAmount);

    //3.get current balance
    //const balanceElement = document.getElementById("balance");
    //const balance = balanceElement.innerText;
  //console.log(balance);

    //4.calculate new balance
    //const newBalance = Number(balance) - Number(CashoutAmount);
    //console.log("new balance", newBalance);
//if(newBalance<0){
    //alert("Invalid Amount");
    //return;
//}
 //console.log("new balance", newBalance);
    //5.update balance
   //const CashoutPinInput=document.getElementById("Cashout-pin");
   //const pin=CashoutPinInput.value;
   //if(pin=='1234'){
     //alert("cashout succesfull");
     //console.log("new balance", newBalance);
     //balanceElement.innerText=newBalance;
  // }else{
     //alert("invalid pin");
    // return;
   //}
//});
