import { pi } from "../ES6+.js"

export let areaOfCircle = (r)=>{

    return pi * r * r;
}

export default class person{
    getName(name){
        console.log(`I am ${name}`)
    }
}

export const p = new person()

