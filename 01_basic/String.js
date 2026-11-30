const name = 'kunal'
const repoCount = 12
console.log(name + repoCount + " value");

// modern version
//`` : • एक से ज़्यादा लाइनों में कोड या टेक्स्ट लिखने के लिए यह बहुत आसान तरीका देता है।

console.log(`Hello my name is ${name} and my repo count is ${repoCount}`);

const gameName = new String('kunal-kumar')    

console.log(gameName[0]);
console.log(gameName.__proto__);


console.log(gameName.length)

console.log(gameName.toUpperCase());
console.log(gameName.charAt(2));
console.log(gameName.indexOf('l'))

// ========== print the first side =========
const newString = gameName.substring(0,4);
console.log(newString)

// ========== print the back side =========

const anotherString = gameName.slice(-11,5)
console.log(anotherString)
// ========== Remove extra space =========

const newStringOne = "    kunal     "
console.log(newStringOne)
console.log(newStringOne.trim())
 // ========== Replace url =========

const url = 'https://kunal.com/kunal%29kumar'
console.log(url)
console.log(url.replace('%29', "_"));

// ask same question
console.log(url.includes('kunal'))

// ========== consvert to string in array===========
console.log(gameName.split('-'))