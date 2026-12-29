let fruits = ['apple', 'banana', 'orange', 'grapes', 'mango', ['', '']];

console.log(fruits[4]); // mango
fruits[4] = 'kiwi'; // changing the value of the 4th index
console.log(fruits[100]); // undefined
// ***** array functions *****
console.log(fruits.length); // 5 length of the array

console.log(fruits.push('papaya', 'jackfruit')); // add new element to the end of the array
console.log(fruits); 
console.log(fruits.pop()); // remove the last element from the array
console.log(fruits); 

fruits.unshift('watermelon', 'pomegranate'); // add new element to the start of the array 10
console.log(fruits); 
console.log(fruits.shift());

console.log(fruits.indexOf('red banana')); // 2

console.log(fruits.includes('red banana')); // true

console.log(fruits.includes('red banana')); // true

console.log(fruits.slice(0, 4)); // true

console.log(fruits.splice(2, 2, 'red banana')); // true
console.log(fruits);

function getFruits(){
    console.log(fruits);
}
getFruits();

let printFruits = () => {
    console.log(fruits);
}
printFruits();
console.log('*********** forEach ***********');
fruits.forEach((fruit, ind, array)=>{

    //console.log(ind);
    if(ind === 2){
        console.log(fruit);
        fruits[ind] = 'orange';
    }

    if(fruit === 'kiwi'){
        console.log(ind);
    }

    console.log(array);
});  // call back function for each element in the array