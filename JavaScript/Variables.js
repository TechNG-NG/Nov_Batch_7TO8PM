let x = 10;
console.log(x)
x = "praveen"  // Let type of variables are reassigned (block level scope)
console.log(x)

const y = 20; // // const type of variables are not reassigned (block level scope)
console.log(y)
// y = 30;


function fun(){
    var z = 30;  // function level scope
    let x = 100;
    const y = 20;
    console.log(x);
}
fun()


var z = 30;  // function level scope (avoid using var)
var z = 200;
console.log(z);


let X = 1000;
let name = "let"
