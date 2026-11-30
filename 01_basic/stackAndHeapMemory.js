// 2 types of memeory
// Stack (premituve): it's copy value milta h.

// Heap (non-premituve): original valu molta(address) h jo bhi value change karnege wo  main me change hoga

// =======Example of stack memory========
let myYouTubeNane = ' kunalcom'

let anotherName = 'guptacom'
anotherName = myYouTubeNane

console.log(myYouTubeNane)
console.log(anotherName)
console.log(myYouTubeNane)

// =======Example of heep memory========

let user1 = {
    email: "user@gmail.com",
    upi: " user@ybl"

}
let user2 = user1

user2.email = 'kunal5674@gmail.com'


console.log(user1.email)
console.log(user2.email)
