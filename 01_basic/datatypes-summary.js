// type
// 1. =====  Primitive =====

// 7 type : string, Number, Boolearn, null , undefined,
// symbol, BigInt

const score = 100;
const scoreValue = 100.4

const isLoggedIn = false
const outsideTemp = null
let userEmail;

const id = Symbol('123')
const anotherId = Symbol('123');

console.log(id === anotherId)

// const bigNumber = 43873475475485478

// ====== Reference type( non primitive) ======

// Array, Objects, Functions

// const heros = ['kunal', 'kumar'];

// let myObj = {
//     name: "kumal",
//     age: 22
// }

const MyFunction = function(){
    console.log("Hello word");
}

console.log(typeof MyFunction)
