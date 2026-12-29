// ************** Arithmetic Operators *************
let a = 10;
console.log(5 + 5)
console.log(5 + 'a')  //concat
console.log(50 - 'a')  //NaN

console.log(10/2) // 5 --> Quotient
console.log(10%2)  // 0 --> reminder

console.log(10%2)  // 0 --> reminder

console.log(2**5)  // 100 --> power
let x = 10
++x;
console.log(x)  // 11 --> Increment
x--;
console.log(x)  // 10 --> Decrement


// ************** Assignment Operators *************

let b = 15;
b += 15; // 30
b += 1;  // 31
b -= 1;  // 30
console.log(b)

// ************** Comparasion Operators *************

console.log(a == 10)  // true 
console.log(a == "10")  // true --> == will compare only content/value
console.log(a === "10")  // false --> == will compare only content and data type

console.log(a != "10")  // false --> == will compare only content/value
console.log(a !== "10")  // true --> == will compare only content and data type

// ************** Logical Operators *************
console.log("************** Logical Operators *************")

console.log(true && true)
console.log((10>9) && (11<9))
console.log((10>9) || (11<9))

console.log(!(11>9))

// ******************* Terinary Operator ****************
console.log('******************* Terinary Operator ****************')
// condition/Expression ? true : false
let mark = 55;
let age = 15;
console.log(((age<19)?true:false)? "teen" : "adult")

console.log((mark<75)?"fail":"pass")