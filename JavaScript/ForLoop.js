// **************** while *********************
// for(init; condition; inc/dec)
for(var i=0; i<2; i++){
    for(var j=0; j<2; j++){
        console.log(i);
    }
    //console.log(j)
}

// **************** while *********************
// while(condition){}
console.log(i)
let a = 10;
while(a<=5){
    console.log('while');
    
    a++;
}

// **************** do while *********************
// do{} while(condition)
let b = 10;
do{
    console.log('do while');
    b++;
}while(b<5)

// **************** for of *********************
// for(value : array){}

let fruits = ['apple', 'banana', 'grapes', 'orange', 'mango']

for(let j=0; j<=5; j+=2){
    console.log(fruits[j]);
}

for(fruit of fruits){
    if(fruit === 'orange'){
        console.log(`${fruit} is my fav`)
    }
    console.log(fruit)
}

// **************** for in *********************
// for(value : object){}

const person = {
    name: 'karishma',
    age: '28',
    isEmp: true,
    company: 'xyz pvt ltd',
    30: 50
}

for(key in person){
    if(key == "age"){
        if(person[key] > 18){
            console.log("adult")
        }
    }

    //console.log(person[key])
}