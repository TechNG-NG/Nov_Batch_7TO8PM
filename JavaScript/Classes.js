class Person{

    // name = 'svithri';  // variable type is not required
    // age = 29
    constructor(name, age){
        this.name = name
        this.age = age
    }

    greet(){
        console.log(`Hello ${this.name}`)  // this is the keyword it use to refer global variable
    }

    getAge(){
        console.log(`I am ${this.age} year old`)
    }

    static getPhone(){
        console.log(`my number is 9876543210`)
    }
}

const p = new Person('subathra', 29);

p.greet()
p.getAge()
Person.getPhone() // static func/var are belongs to class not object

console.log(p instanceof Person)
// const p1 = new Person('subathira', 39);
// p1.greet()
// p1.getAge()

// const p2 = new Person('manoj', 27);
// p2.greet()
// p2.getAge()
console.log(p.name)


//**************** School *************** */
class Eight{
    std = 8;

    constructor(){  // constructor is special funtion, It will run when object is created
        console.log(`i'll always run when object is create`)
    }

    std1(age){
        console.log(`i am savithri and my age is ${age}`)
    }

    std2(){
        console.log(`i am subathra`)
    }

    std3(){
        console.log(`i am manoj`)
    }
}


class Nine{
    std = 9

    std1(){
        console.log(`i am savithry`)
    }

    std2(){
        console.log(`i am subadhra`)
    }

    std3(){
        console.log(`i am mohan`)
    }
}
const d = 10;
const e = new Eight();
console.log(e instanceof Nine)
//e.std1(25)
const e1 = new Eight();
const e2 = new Eight();

const n = new Nine();
n.std1()