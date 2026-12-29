let a :number = 10;

console.log(a)
let b:string = "10"
console.log(b)

b = "Subathra"

console.log(b)

let fruits:Array<string> = ['apple', 'banana', 'grapes', 10, true]  // any
console.log(typeof(fruits))
console.log(fruits)

const person :{    // interface
    name: string,
    age: number
} = {
    name: 'mohan',
    age: 24,
    //height: 6.5
}

console.log(typeof(person))
console.log(person)

function greet():string{

    return '10'
}

console.log(greet())

function add(a:number, b:number){
    console.log(a+b)
}

add(10, "20")