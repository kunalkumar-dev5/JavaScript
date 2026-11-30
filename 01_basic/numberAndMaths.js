// number
// const score = 400
// console.log(score)

// const balance = new Number(100)
// console.log(balance)

// console.log(balance.toString().length);
// console.log(balance.toFixed(1));

// const otherNumber  = 123.8934
// console.log(otherNumber.toPrecision(5));

// const hundreds = 1000000
// console.log(hundreds.toLocaleString('en-IN'))


// ===========Maths============
console.log(Math);

// only negative value change to positive value
console.log(Math.abs(-33))

//rount of 4.3 => 4 give me
console.log(Math.round(4.3))

// ceil of 4.4 => 5 give me 
console.log(Math.ceil(4.2))

// floor 4.3 =? 4
console.log(Math.floor(4.9))

// find the array me min value
console.log(Math.min(4,34,5,2,12))

// find the array me max value
console.log(Math.max(4,34,5,2,12))


// always give me value 0 to 1;
console.log(Math.random())
console.log((Math.random()*10)+1)

const min = 10
const max=20;
console.log(Math.floor(Math.random() * (max - min  + 1) + min))