class grandFather{
    constructor(gfName, gfAge,){
        this.gfName = gfName;
        this.gfAge = gfAge;
    }

    getGrandFatherName(){
        console.log(`I'am ${this.gfName}`)
    }

    getGrandFatherAge(){
        console.log(`I'am ${this.gfAge} year old`)
    }
}

class father extends grandFather{  // extends keyword is used to inherit the properties and methods of the parent class
    constructor(gfName, gfAge, fatherName, fatherAge){
        super(gfName, gfAge,); // super keyword is used to call the constructor of the parent class constructor
        this.fatherName = fatherName;
        this.fatherAge = fatherAge;
    }

    getFatherName(){
        console.log(`I'am ${this.fatherName}`)
    }

    getFatherAge(){
        console.log(`I'am ${this.fatherAge} year old`)
    }

    getFamilyName(){
        console.log(`we are xyz family`)
    }
}

class son extends father{  // extends keyword is used to inherit the properties and methods of the parent class
    constructor(gfName, gfAge, fatherName, fatherAge, name, age){
        super(gfName, gfAge, fatherName, fatherAge); // super keyword is used to call the constructor of the parent class
        this.name = name;
        this.age = age;
    }

    getName(){
        console.log(`I'am ${this.name}`)
    }

    getAge(){
        console.log(`I'am ${this.age} year old`)
    }

    getFamilyName(a, b, c){
        if(c !== undefined){
            console.log(`we are abc family`)
        }else{
            console.log(`we are efg family`)
        }
    }

    // getFamilyName(a, b){
    //     console.log(`we are efg family`)
    // }
}

const f = new son('kumar', 85, "samy", 55, "ranm", 15);
f.getName();
f.getFatherName();
f.getGrandFatherName();
f.getFamilyName(10, 20, 30); // this will call the getFamilyName method of the son class because it is the last class in the inheritance chain
