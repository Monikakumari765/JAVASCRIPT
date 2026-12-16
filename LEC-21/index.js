// conditional statments 
// let age = 16;

// if(age>18){
//     console.log("ready to vote" );
// } 

// if(age<18){
//     console.log(" not ready to vote" );
// } 


// if else 
// let age = 25;

// if (age >= 18) {
//     console.log("Adult")
// } else {
//     console.log("Not an Adult")
// };

// else if 
// const x = 0;

// if (x > 0) {
//     console.log("Positive.");
// } else if (x < 0) {
//     console.log("Negative.");
// } else {
//     console.log("Zero.");
// };

// let age = 16;
// age >= 18? console.log("adult") :console.log("not adult");

// alert("hello!"); used for one time as a popup

let score = 75;
let grade;

if (score >= 90 && score <= 100) {
    grade = "A";
} else if (score >= 70 && score <= 89) {
    grade = "B";
} else if (score >= 60 && score <= 69) {
    grade = "C";
} else if (score >= 50 && score <= 59) {
    grade = "D";
} else if (score >= 0 && score <= 49) {
    grade = "F";
}

console.log("according to your scores, your grade was : ", grade);