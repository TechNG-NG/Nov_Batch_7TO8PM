const person = {   // JavaScript Object Notation (JSON)
    name: 'Dhinesh',
    age: 29,
    height: 6.5,
    getHeight: function(){
        console.log(`my height is ${this.height}`)
    },
    20: 50,
    hobbies: ['cricket', 'football', 'chess', { name: 'reading', type: 'book' }],
    address: {
        city: 'Chennai',
        state: 'Tamil Nadu',
        country: 'India'
    }
}

console.log(person.name);
console.log(person['20']);
person.getHeight();
person.height = 6.2;
person.getHeight();

console.log(person.address.city);  // JSON path
console.log(person.hobbies[3].name);  // JSON path

for (let key in person){
    console.log(key);
    if(key === 'hobbies'){
        for(let hobby of person[key]){
            console.log(hobby);
        }
        console.log(person[key][3].name);
    }
    console.log(person[key]);
}