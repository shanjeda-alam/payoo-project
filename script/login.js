console.log("Login functionality comming");
document.getElementById("login-btn").addEventListener("click",function(){
 //1-get the mobile number input
 const numberInput=document.getElementById("input-number");
 const contactNumber = numberInput.value;
 console.log(contactNumber);
 //2-get the  pin
  const pinInput=document.getElementById("input-pin");
 const pin = pinInput.value;
 console.log(pin);
  //3-match pin & mobile number
  if(contactNumber=="01837087886" && pin=="1234"){
//3-1 true::;>>alert>homepage
 alert("login success");
 window.location.replace("/home.html")
  }else{
    //3-1 true:::>>alert>return
    alert("log in failed");
    return;
  }
  
  
});