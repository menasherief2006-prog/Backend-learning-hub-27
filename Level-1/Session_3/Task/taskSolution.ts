/* ============================================
   Am Farouk's Koshary Cart Goes Digital
   Solution file 
============================================ */

console.log(" ---------- 1️⃣  Sync vs Async — Why Bother? ----------");
 
// Blocking version
function cookRice():void{
   let counter=0;
   for(let i=0;i<10000000000;i++){
      counter++;
   }
   console.log(counter);
}
console.log("Rice starting...");
cookRice();
console.log("Am Farouk yells at the next customer");
console.log("Rice done!");

// Non-blocking version
async function cookRiceAsync() {
   setTimeout(()=>{
     let counter=0;
   for(let i=0;i<10000000;i++){
      counter++;
   }
   console.log(counter);
   },2000)
}
cookRiceAsync();
console.log("Am Farouk yells at the next customer");
console.log("Rice done!");

/*Explanation section 
The cookRice function Freezes the rest of the code until it finishes looping ,
on the other hand
cookRiceAsync function lets Am Farouk keep yelling immediately without freezing anything*/

console.log(" ---------- 2️⃣  Callbacks — The Rice Guy Finally Calls Back ---------- ");

function orderRice(callback:(x:string)=>void){
  console.log("Calling the rice supplier...");
   setTimeout((x:string)=>{
      callback("Rice delivered!")
   },1000)
}
orderRice((message) => {
  console.log(message);
});
console.log("Am Farouk keeps serving customers while waiting");

console.log("---------- 3️⃣  Promises — Promising the Customer Their Order ----------");

const koshariOrder = new Promise((resolve, reject) => {
   setTimeout(()=>{
      resolve("Order ready! 🍝");
   },2000)
})
koshariOrder.then((res)=>{
  console.log(res);
}).catch((rej)=>{
  console.log(rej);
})

const sauceOrder = new Promise((resolve, reject) => {
   reject("We're out of da2a!");
})
sauceOrder.then((res)=>{
  console.log(res);
}).catch((rej)=>{
  console.log(rej);
})


console.log(" ---------- 4️⃣  Promise Chaining — The Full Order Pipeline ----------");

function getRice(){
   return new Promise<string>((resolve, reject) => {
      setTimeout(()=>{
       resolve("Rice ready");
      },2000)
   })
}
function getChickpeas(rice:string){
   return new Promise<string>((resolve, reject) => {
      setTimeout(()=>{
       resolve("Chickpeas ready, rice was: " + rice);
      },2000)
   })
}
function getSauce(chickpeas:string){
   return new Promise<string>((resolve, reject) => {
      setTimeout(()=>{
       resolve("Sauce added, previous: " + chickpeas);
      },2000)
   })
}

getRice()
.then(
   (rice)=> getChickpeas(rice))
.then(
   (chickpeas)=> getSauce(chickpeas))
.then(
   (order)=> {console.log(order)})
.catch((err)=> {console.log(err);});

console.log(" ---------- 5️⃣  Async/Await — Am Farouk Learns to Chill ----------");

async function makeKoshari(){
   try {
      let rice = await getRice();
      let chickpeas = await getChickpeas(rice);
      let order = await getSauce(chickpeas);
      console.log(order);
   }catch(err){
     console.log(err);
   }
}

makeKoshari();