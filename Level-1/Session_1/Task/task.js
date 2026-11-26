/*
 * The Great Pizza Disaster of 2026 🍕
 *
 * Ahmed is starving at 2 AM, and Khaled the delivery guy
 * has lost his way because his GPS stopped working.
 * Help Khaled deliver the pizza before it turns into a frisbee!
 */

// ==========================================
// 1️⃣ Values & Variables
// ==========================================
let studentName = "Ahmed";
const pizzaFlavor = "pepperoni";

// ==========================================
// 2️⃣ Data Types
// ==========================================
let hungerLevel = 10;
let isPizzaHot = true;
let deliveryAddress = "Madinaty"

console.log(typeof(studentName));
console.log(typeof(pizzaFlavor));
console.log(typeof(hungerLevel));
console.log(typeof(isPizzaHot));
console.log(typeof(deliveryAddress));

// ==========================================
// 3️⃣ Type Conversion & Coercion
// ==========================================
let totalOrder = "85";
let Tip = 15;
let totalWithTips = Number(totalOrder) + Tip + Number(true);

console.log(totalWithTips);

// ==========================================
// 4️⃣ Basic Operators
// ==========================================
let PizzaCost = Number(totalOrder) + Number(true);
let totalBill = PizzaCost + Tip;
let minutesWaiting = 45 + 15;

if(minutesWaiting === 0)
    console.log("minutesWaiting is zero");
 else if(minutesWaiting%2 === 0)
    console.log("minutesWaiting is even");
 else
    console.log("minutesWaiting is odd");


// ==========================================
// 5️⃣ Operator Precedence
// ==========================================

//2 + 3 * 4 - 1 => 13
//(2 + 3) * (4 - 1)) => 15

console.log((2 + 3 * 4 - 1) , ((2 + 3) * (4 - 1)) );


// ==========================================
// 6️⃣ If / Else Statements
// ==========================================

if(isPizzaHot === true && hungerLevel>7){
    console.log("OPEN THE DOOR AND SPRINT");
}else if(hungerLevel>=5 && hungerLevel<=7){
    console.log("Walk, you have dignity");
}else{
    console.log("Order sushi next time");
}

// ==========================================
// 7️⃣ Statements & Expressions
// ==========================================




// ==========================================
// 8️⃣ Strings
// ==========================================




// ==========================================
// 9️⃣ Template Literals
// ==========================================




// ==========================================
// 🔟 Intro to Arrays & Objects
// ==========================================




// ==========================================
// 1️⃣1️⃣ Functions & Arrow Functions
// ==========================================




// ==========================================
// 1️⃣2️⃣ Loops
// ==========================================




// ==========================================
// 1️⃣3️⃣ Comments
// ==========================================




// 🍕 GOOD LUCK! HELP KHALED DELIVER AHMED'S PIZZA! 🍕
