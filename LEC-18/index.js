let x = BigInt("123");
let y = Symbol("hello");
// bigint and symbol

let n = 42;
let pi = 3.14;
// numeric 

let s = "Hello, World!";
// string

let bool= true;

let notAssigned;
console.log(notAssigned);

let empty = null;

let obj = {
    name: "Amit",
    age: 25
};
console.log(obj["age"]);
console.log(obj.age);


const student = {
    fullName: "Rahul Kumar",
    age: 20,
    cgpa: 8.2,
    isPass: true,
};

student["age"] = student["age"] + 1;

console.log(student["cgpa"]);


// create a constant object called "product" to store information shown in the picture 
const product = {
    name: "Product Name",
    price: 1000,
    rating: 4.5,
    offer: true,
};
// console.log(product);

// create a  constant object called "profile" to store information shown in the picture
const profile = {
    username : "monika kumari",
    isfollow : false,
    followers :123,
    following : 123 
};
console.log(profile);
