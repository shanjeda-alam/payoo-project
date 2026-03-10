//machine id->input value
function getValueFromInput(id){
    const input=document.getElementById(id);
   const value=input.value;

    console.log(id,value);
   return value;

}
//machine ->balance
function getBalance(){
   const balanceElement=document.getElementById("balance");
   const balance=balanceElement.innerText;
   console.log("current Balance");
   return Number(balance);

}
//machine->set balance

function setBalance(value){
    const balanceElement=document.getElementById("balance");
    balanceElement.innerText=value;
}
// machine id > hide all>show all
function showOnly(id){
    console.log("showOnly");
    const addMoney=document.getElementById("add-money");
    const cashout=document.getElementById("cashout");
    addMoney.classList.add("hidden");
    cashout.classList.add("hidden");
    //show id class
   const selected=document.getElementById(id);
   selected.classList.remove("hidden");
}
