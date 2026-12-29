// Importing and exporting
import { areaOfCircle, p } from "./test/exports.js"
import person from "./test/exports.js"  // Export default

export let pi = 3.141  // 22/7

console.log(areaOfCircle(5))

p.getName('Mohan')

const p1 = new person()
p1.getName('Savithiri')


// Distructing
let [a, b, c, d] = [10, 20]
let {x, y} = { y:40, x:30 }

console.log(x)


// Spread
let num = [1, 2, 3]
let nums = [ 4, ...num, 5]
console.log(nums[2])

let z = num[1]
// Rest
function sum(...num){ // multiple value parameter into single array
    console.log(num)
    let s = 0;
    for(let n of num){
        s += n;  // s = s + n
    }
    console.log(s)
    //console.log(num.reduce((a, b)=>a + b, 0))
}

sum(10)

sum(10, 30)

sum(10, 40, 50)

const user = {
    name: "karishma",
    age: 25,
    hobbies: { play: "batmiton", read: "book"},
     //height: { eat: "food"}

}

console.log(user.height?.eat)