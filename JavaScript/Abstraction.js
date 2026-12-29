class bankAccount{
    name = 'Mohan';
    #balance = 2000  // private variable, it can only be accessed within the class

    widthdrawal(amount){
        this.#balance -= amount;
        console.log(`my balance is ${this.#balance}`)
    }

    deposit(amount){
        this.#balance += amount;
        console.log(`my balance is ${this.#balance}`)
        return this.#balance
    }

    getBalance(){  // private method, it can only be accessed within the class
        console.log(`my balance is ${this.#balance}`)
    }
}

const b = new bankAccount();
console.log(b.name)
b.getBalance()
b.deposit(500)
b.getBalance()


//******************** Encapsulation*********** */
class person {
    name = 'Dhinesh'
    age = 29
    #height = 6.5

    getHeight(){
        //console.log(`my height is ${this.#height}`)
        return this.#height
    }

    setHeight(height){
        this.#height = height;
        //console.log(`my height is ${this.#height}`)
    }

}

const p = new person();
console.log(p.name)
console.log(p.age)
let height = p.getHeight()
console.log(height)
p.setHeight(6.2)
let newHeight = p.getHeight()
console.log(newHeight)

// ************* Real Abstraction **************
// abstract person {
//     name;
//     #age;

//     occupatiopn(){ }
// }

class shape {
    occupation(){ throw new Error('THis method must impelemented')}
}

class person1 extends shape{
    name = 'suba'
    #age = 30
    constructor(){
        super();
    }
    getName(){
        return this.name;
    }
}
const p1 = new person1();
p1.getName()