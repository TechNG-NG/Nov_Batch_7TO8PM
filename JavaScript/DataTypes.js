let x = 10;

x = "praveen"

x = true

x = null

x = undefined
let z = null;
console.log(typeof(z));
console.log(z);

let sym = Symbol();
console.log(typeof(sym));

let num = 346357657356734573442345734n;
console.log(typeof(num));


let fruits = ['apple', 'banana', 'grapes', 'orange', 50]  // ordered collection
console.log(fruits)
console.log(typeof(fruits))

const greet = function greeting(){
                    
                    let sum = 10 + 50;

                    const name = 'Mohanraj'

                    let fruits = ['apple', 'banana', 'grapes', 'orange']
                    console.log("Hello all")
                    // return 10
                }

console.log(greet());
console.log(typeof(greet()))

// {key : value}
const person = {name : 'karishma', age: 30, isEmp: true, company: "xyz pvt ltd", 30: 50}  // // unordered collection

console.log(person)
console.log(typeof(person))

let name = 'Savitha'

const welcome = `Hello ${person['age']} Welcome to TechNG`

console.log(welcome)