document.getElementById("add-btn").addEventListener("click",function(){
 console.log("add money button click");
 //1 bank account get 
    const bankAccount=getValueFromInput("add-money-bank");
    console.log(bankAccount);
    if(bankAccount=="select a Bank"){
        alert("olease select a bank");
        return;
    }
//2- get bank account number
const account=getValueFromInput("add-money-number");
if(account.length !=11){
    alert("invailed acc no");
    return;
}
//3-get ammount
const ammount=getValueFromInput("add-money-amount");
const newBalance=getBalance() +Number(ammount);
console.log(newBalance);
const pin=getValueFromInput("add-money-pin");
if(pin == 1234){
    alert("add money successful");
    setBalance(newBalance);
}else{
    alert("Invalid pin");
    return;
}
});