// var time = new Date();
// document.write(time);


// var month = new Date();
// var CurrMonth = month.getMonth();
// if(CurrMonth===0){
//     document.write('Current month: January')
// }
// else if(CurrMonth===1){
//     document.write('Current month: feburary')
// }
// else if(CurrMonth===2){
//     document.write('Current month: March')
// }
// else if(CurrMonth===3){
//     document.write('Current month: April')
// }
// else if(CurrMonth===4){
//     document.write('Current month: May')
// }
// else if(CurrMonth===5){
//     document.write('Current month: June')
// }
// else if(CurrMonth===6){
//     document.write('Current month: July')
// }
// else if(CurrMonth===7){
//     document.write('Current month: August')
// }
// else if(CurrMonth===8){
//     document.write('Current month: September')
// }
// else if(CurrMonth===9){
//     document.write('Current month: October')
// }
// else if(CurrMonth===10){
//     document.write('Current month: November')
// }
// else if(CurrMonth===11){
//     document.write('Current month: December')
// }


// var date = new Date();
// var day = date.getDay();
// if(day === 0){
//     document.write('toda is: Sun')
// }
// else if(day === 1){
//     document.write('toda is: Mon')
// }
// else if(day === 2){
//     document.write('toda is: Tue')
// }
// else if(day === 3){
//     document.write('toda is: Wed')
// }
// else if(day === 4){
//     document.write('toda is: Thu')
// }
// else if(day === 5){
//     document.write('toda is: Fri')
// }
// else if(day === 6){
//     document.write('toda is: Sat')
// }


// var date = new Date();
// var day = date.getDay();
// console.log(day);

// if(day === 0){
//     document.write("it's a funday");
// }
// else if(day === 6){
//     document.write("it's a funday");
// }


// var date = new Date();
// var newDate = date.getDate();
// if(newDate < 16){
//     document.write("first fifteen days of month");
// }
// else if(newDate>16){
//     document.write("last fifteen days of month");
// }


// var date = new Date();
// document.write('Current date: '+ date+"<br>")
// // var midElapsedDate = Date.now();
// var miliseconds = date.getTime();
// document.write("Elapsed milliseconds sinnce Januart 1, 1970: "+miliseconds+"<br>");
// document.write("Elapsed minutes sinnce Januart 1, 1970: "+miliseconds/(1000*60*60)+"<br>");


// var date = new Date();
// var dateUpdate = date.getHours();
// if (dateUpdate < 12 && dateUpdate <= 23) {
//     document.write("it's AM");

// }
// else if (dateUpdate >= 12 && dateUpdate < 23) {
//     document.write("it's PM");

// } 


// var date = new Date("Dec 31 2020");
// document.write("later date: "+date+"<br>")


// var firstRamadan = new Date("june 18 2015");
// var daysPassed = new Date();
// var diff = daysPassed - firstRamadan;
// var days = diff / (1000*60*60*24);
// days = Math.floor(days);
// document.write(days+" days have passed since 1st ramadan, 2015");


// var date = new Date("jan 01 2015");
// var reffDay = new Date("dec 05 2015");
// var diff = reffDay - date;
// var sec = diff / (1000);
// document.write("on refference date "+ reffDay +", "+ sec+ " had passes since beginning of 2015");


// var currDate = new Date();
// document.write("current date: "+ currDate+"<br>");
// currDate.setHours(currDate.getHours() - 1);
// document.write("1 hour ago,it was "+ currDate+"<br>");

// var currDate = new Date();
// var hours = currDate.getHours();
// updateHours = currDate.setHours(hours - 1);
// document.write("current date: "+ currDate+"<br>");
// document.write("1 hour ago,it was "+ updateHours+"<br>") __________________________________ wrong method is storing in a variable


// var age = +prompt("enter your age");
// var date = new Date();
// var today = date.getFullYear();
// var year = today - age;
// document.write("age: "+ year);


// var customerName = prompt("your name?");
// var currentMonth = prompt("current month?");
// var numberOfUnits = +prompt("number of units?");
// var chargePerUnit = +prompt("charge per unit?");
// var netAmount = +prompt("net amount payable(within due date)?");
// var latePaymentSurcharge = +prompt("late payment surcharge?");

// var amontPayableFormula = numberOfUnits * chargePerUnit;
// var grossAmountPayableFormula = netAmount + latePaymentSurcharge;

// document.write("Customer Name: "+ customerName + "<br>");
// document.write("Month: "+ currentMonth + "<br>");
// document.write("Number of units: "+ numberOfUnits + "<br>");
// document.write("Charges per unit: "+ chargePerUnit + "<br><br>");

// document.write("net amount payable(within due date): "+ amontPayableFormula + "<br>");
// document.write("Late payment surcharge: "+ latePaymentSurcharge + "<br>");
// document.write("gross amount payable (after due date): "+ grossAmountPayableFormula + "<br>");