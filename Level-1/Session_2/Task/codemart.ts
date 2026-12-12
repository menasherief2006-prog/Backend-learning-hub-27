 // Part 0 - The Buggy JavaScript
 // ============================================================

 /*let order:{customer:string,items: { price: number ; quantity: number }[]}={
    customer: "Layla",
    items:[
        { price: "250 EGP" , quantity: 2 },
        { price: 100, quantity: 1 }
    ]} */
 
/* function calculateOrderTotal(items, discount) {
  let total = 0;
  for (const item of items) {
    total += item.price * item.qty;
  }
  return total - discount;
}*/

//console.log(calculateOrderTotal(order.items, "50"));
//console.log(order.shippingAddress.city);

// ============================================================
// Part 2 - Order Status 
// ============================================================

 type OrderStatus= "pending"|"shipped"|"delivered" |"cancelled";
function canCancelOrder(status: OrderStatus): boolean{
   return status === "pending" || status === "shipped";
}
console.log(canCancelOrder("pending"));
console.log(canCancelOrder("delivered"));
//canCancelOrder("refunded");
//Error: Argument of type '"refunded"' is not assignable to parameter of type 'OrderStatus'.

// ============================================================
 console.log( "Part 3 - Warehouse Bins" )
console.log("============================================================")

type WarehouseBin = [aisle:number , shelf:number];
const trueBin:WarehouseBin=[4, 12];
console.log(trueBin);
//const errorBin :WarehouseBin=[12, "A"];
//Error: Type 'string' is not assignable to type 'number'.

// ============================================================
 console.log( "Part 4 - Products and Orders" )
 console.log("============================================================")


// a) Interfaces //
interface Product{ 
    id: string,
    name: string,
    price: number,
    costPrice: number
}
interface OrderItem{ 
    product: Product,
    quantity: number
}
interface Order{ 
    id: string,
    customer: string, 
    items: OrderItem[],
    status: OrderStatus, 
    shippedAt?: string,
    readonly createdAt: string
}

// b) Create some data //
let product:Product={
     id : "101",
     name : "Ali",
     price : 100,
     costPrice: 300
}

let pendingOrder:Order={
    id: "102",
    customer: "Layla", 
    items: [{product:product, quantity: 3}],
    status: "pending", 
    createdAt: new Date().toISOString()
}

// c) Ship it //

pendingOrder.status="shipped";
pendingOrder.shippedAt=new Date().toISOString();
console.log(pendingOrder);

// d) Test `readonly` //

//pendingOrder.createdAt = "2020-01-01"
//Error: Cannot assign to 'createdAt' because it is a read-only property.

// e) Update the total function //

function calculateOrderTotal(items: OrderItem[], discount: number = 0):number{
    let total=0;
    for (const item of items) {
     total +=  item.product.price * item.quantity;
    }
     return total - discount;
 }
console.log(calculateOrderTotal(pendingOrder.items));

// ============================================================
 console.log( "Part 5 - Type Narrowing" )
console.log("============================================================")

function findProductById(id: string | number): Product | undefined {
  let searchId: string;
  if (typeof id === "number") {
    searchId = id.toString();
  } else {
    searchId = id;

  if (product.id === searchId) {
    return product;
  }else
  return undefined;
}}

const foundByString = findProductById("101");
if (foundByString) {
  console.log("Found by string:", foundByString);
} else {
  console.log("Product not found");
}

const foundByNumber = findProductById(101);
if (foundByNumber) {
  console.log("Found by number:", foundByNumber);
} else {
  console.log("Product not found");
}

const notFound = findProductById("999");
if (!notFound) {
  console.log("Product not found for ID 999");
}



// ============================================================
 console.log( " Part 6 - Generics" )
console.log("============================================================")

function getFirst<T>(arr:T[]):T|undefined{
    if(arr[0]!=undefined)
        return arr[0];
    else
        return undefined;
}
let arrOfStrings:string[]=["First string","Secound string","Third string"]
let emptyArray:[]=[];
console.log(getFirst(pendingOrder.items));
console.log(getFirst(arrOfStrings));
console.log(getFirst(emptyArray));

//2-Generic interface
interface ApiResponse<T> {
  data: T;
  message: string;
}
//3-Create and log
let orderResponse:ApiResponse<Order>={  
  data: pendingOrder,
  message: "The order is fetched successfully"
};
let productResponse:ApiResponse<Product>= {
  data: product,
  message: "The product is fetched successfully"
};

console.log("Order API Response", orderResponse);
console.log("Product API Response",productResponse);
//When assigning string to data in an ApiResponse<Order>
//Error: Type 'string' is not assignable to type 'Order'.

// ============================================================
 console.log( "Part 7 - Utility Types" )
console.log("============================================================")
//1
type NewProduct=Omit<Product,"id">;
//2
type ProductPreview=Pick<Product,"id"|"name">;
//3
type ProductUpdate = Partial<Omit<Product, "id">> & Readonly<Pick<Product, "id">>;
//4
type PublicProduct=Omit<Product,"costPrice">;
//5-Creat values
let newProduct:NewProduct={
     name : "David",
     price : 150,
     costPrice: 350
}
let productPreview:ProductPreview={
     id: "103",
     name : "Kevin"
}
let productUpdate:ProductUpdate={
    id:"104",
    costPrice: 400
}
let publicProduct:PublicProduct={
     id: "103",
     name : "Nadeen",
     price : 200
}
//6
function createProduct(input: NewProduct): Product {
  return {
    id: crypto.randomUUID(), 
    ...input,
  };
}

const created = createProduct({
  name: "Created product",
  price: 250,
  costPrice: 500,
});
console.log("Created Product:", created);

//7
function updateProduct(product: Product, changes: ProductUpdate): Product {
  return {
    ...product,
    ...changes,
  };
}

const updated = updateProduct(created, { id:created.id,price: 30 });
console.log("Original Product:", created);
console.log("Updated Product:", updated);

//8
function toPublicProduct(product: Product): PublicProduct {
  return {
    id: product.id,
    name: product.name,
    price: product.price,
  };
}
const publicItem = toPublicProduct(updated);
console.log("Public Product:", publicItem);

 //console.log(publicItem.costPrice);
// Error: Property 'costPrice' does not exist on type 'PublicProduct'.