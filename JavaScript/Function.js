// function nameFunction() {   code here    }  ==> Syntext
// Hoisting is every decelaration will be moved to top of the scope

console.log(a)
var a = 10;
//console.log(a)

greeting()

function greeting(){
    console.log(`Hello all welcome to TechNG`)
}

//let name = 'mounika'  // Global variable
let hi = function greet(name, age){  // name parameter
    //var name = 'mohan'  // local variable
    console.log(`Hello ${name} welcome to TechNG, I am ${age} year old`)
}

hi('subathra', 20) // arguments
// greet('karishma') // arguments
// greet('mohan', 30) // arguments

//greet()

//console.log(`Hello all welcome to TechNG`)

// **************** Arrow function *******************

let arrow = (x)=>{
    console.log(`I am running in arrow function ${x}`)
}

arrow(10)

let sum = (a, b)=> a+b;

console.log(sum(10, 20))

// ******************** return function *******************

// function areaOfCircle(r){
//     let area = 3.141 * r * r;
//     //console.log(area)
//     return area
// }

let areaOfCircle = (r)=>{


    return 3.141 * r * r;
}
console.log(areaOfCircle(5))

function areaOfRect(){

}

areaOfCircle(5)
areaOfRect(5)
