
 console.log(" The Great Pizza Disaster of 2026 🍕");

/* **multi-line comment** tragedy of The Great Pizza🍕
 * Ahmed is starving at 2 AM, and Khaled the delivery guy
 * has lost his way because his GPS stopped working.
 * Help Khaled deliver the pizza before it turns into a frisbee!
 */

console.log(" ========================================== ");
console.log("1️⃣  Values & Variables");
console.log(" ========================================== ");

let studentName = "Ahmed";
const pizzaFlavor = "pepperoni";
console.log("Variables have been intialized");

console.log(" ========================================== ");
console.log("2️⃣  Data Types");
console.log(" ========================================== ");

let hungerLevel = 10;
let isPizzaHot = true;
let deliveryAddress = "Madinaty"
console.log("The typeof studentName is "+ typeof(studentName));
console.log("The typeof pizzaFlavor is "+ typeof(pizzaFlavor));
console.log("The typeof hungerLevel is "+ typeof(hungerLevel));
console.log("The typeof isPizzaHot is "+ typeof(isPizzaHot));
console.log("The typeof deliveryAddress is "+ typeof(deliveryAddress));

console.log(" ========================================== ");
console.log("3️⃣  Type Conversion & Coercion");
console.log(" ========================================== ");

let totalOrder = "85";
let Tip = 15;
let totalWithTips = Number(totalOrder) + Tip + Number(true);

console.log(totalWithTips);

console.log(" ========================================== ");
console.log("4️⃣  Basic Operators");
console.log(" ========================================== ");

let PizzaCost = Number(totalOrder) + Number(true);
let totalBill = PizzaCost + Tip;
let minutesWaiting = 45 + 15;

if(minutesWaiting === 0)
    console.log("minutesWaiting is zero");
 else if(minutesWaiting%2 === 0)
    console.log("minutesWaiting is even");
 else
    console.log("minutesWaiting is odd");


console.log(" ========================================== ");
console.log("5️⃣  Operator Precedence");
console.log(" ========================================== ");

//2 + 3 * 4 - 1 => 13
//(2 + 3) * (4 - 1)) => 15

console.log("1st Expression's output = " + (2 + 3 * 4 - 1));
console.log("2nd Expression's output = " + ((2 + 3) * (4 - 1)));


console.log(" ========================================== ");
console.log("6️⃣  If / Else Statements");
console.log(" ========================================== ");

if(isPizzaHot === true && hungerLevel>7){
    console.log("OPEN THE DOOR AND SPRINT");
}else if(hungerLevel>=5 && hungerLevel<=7){
    console.log("Walk, you have dignity");
}else{
    console.log("Order sushi next time");
}

console.log(" ========================================== ");
console.log("7️⃣  Statements & Expressions");
console.log(" ========================================== ");

/*
  Difference between Expression and Statement:
  1- An Expression produces a boolen value .
  2- A Statement performs an action .
*/

//as when hungerLevel = 10;
//the Expression hungerLevel > 5 gives true 

/* Statement
if (hungerLevel > 5) {
  console.log("HungerLevel is greater than 5");
}*/

console.log(" ========================================== ");
console.log("8️⃣  Strings");
console.log(" ========================================== ");

console.log("pizzaFlavor TO UPPERCASE : " + pizzaFlavor.toUpperCase());
console.log("pizzaFlavor's Length : " + pizzaFlavor.length);
console.log("includes pepper ? : " + pizzaFlavor.includes("pepper"));

console.log(" ========================================== ");
console.log("9️⃣  Template Literals");
console.log(" ========================================== ");

console.log(`${studentName} Ordered a ${pizzaFlavor} pizza with total cost = ${totalBill}$ , MinutesWaiting :${minutesWaiting} minutes. `);


console.log(" ========================================== ");
console.log("🔟  Intro to Arrays & Objects ");
console.log(" ========================================== ");

let toppings = ["Sweet corn","Parmesan cheese","BBQ Chicken"];
let order = {
    customer : studentName,
    flavor : pizzaFlavor,
    isDelivered : false
};
order.isDelivered = true
console.log("After pizza arrives =>"+ order.isDelivered);

console.log("Toppings availble are : ");
for(let i=0;i<3;i++){
   console.log(toppings[i]);
}

console.log(" ========================================== ");
console.log(" 1️⃣ 1️⃣  Functions & Arrow Functions ");
console.log(" ========================================== ");

//**single-line comment**

function calculateTotal(price, tip){
    return price + tip;    
}
let calculateTotal2= (price, tip)=>(price + tip);
       
console.log("Output of regular function: "+ calculateTotal(200, 20));
console.log("Output of arrow function: "+ calculateTotal2(200, 20));


console.log(" ========================================== ");
console.log(" 1️⃣ 2️⃣  Loops");
console.log(" ========================================== ");

let Stops= ["Ahmed", "Sara", "Mona", "Tarek"];
for(let i=0;i<3;i++){
    console.log(`"Delivering to ${Stops[i]}..."`);
    if(Stops[i]="Ahmed")
        break;
}


console.log(" ========================================== ");
console.log(" 1️⃣ 3️⃣  Comments");
console.log(" ========================================== ");

console.log("single-line comment is done");
console.log("multi-line comment is done");
console.log(" ========================================== ");




// 🍕 GOOD LUCK! HELP KHALED DELIVER AHMED'S PIZZA! 🍕
console.log("🍕 I HAVE HELPED KHALED DELIVER AHMED'S PIZZA! 🍕");

