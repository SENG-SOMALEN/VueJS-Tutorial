/*
/   String Variable
*/
let fullName: string = "Seng Somalen";
let fistName: string = "Seng";
let lastName: string = "Somalen";

// console.log(`My name is ${fistName} ${lastName}`);
// console.log(fullName);


/*
/   Number Variable  
*/
let a: number = 3;
let b: number = 3;

let result: number = a + b;
// console.log(`Result: ${result}`);

/*
/   Boolean Variable
*/

let isStudent: boolean = true;
let isFemale: boolean = false;

// console.log(`Student: ${isStudent}`);
// console.log(`Female: ${isFemale}`);

/*
/   Null Variable
*/

let data: null = null;
// console.log(data);

/*
/   Null and String
*/

let isData: string| null = null;
isData = "Product1";

// console.log(isData);

/*
/   Undifained Variable
*/

let value: undefined = undefined;

// console.log(value);

/*
/   Bigint Variable
*/

let bigNumber: bigint = 12456543223432n;

// console.log(bigNumber);

/*
/   Symbol Variable
*/

let user1 = Symbol("id");
let user2 = Symbol("id");

console.log(user1);
console.log(user2);
console.log(user1 === user2);

let userId: symbol = Symbol("user");
let productId: symbol = Symbol("product");

console.log(userId);
console.log(productId);




