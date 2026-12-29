// console.log('START')

// setTimeout(()=>{console.log('Inside timeout')}, 2000) // fullfill or reject

// console.log('STOP')


// let pizzaOrder = new Promise((resolve, reject)=>{
//     let pizza = false;

//     if(pizza){
//         resolve('Pizza is ready')
//     }else{
//         reject('Pizza is not available')
//     }
// })

// pizzaOrder.then((result)=>{ console.log(result)}).catch((result)=>{console.log(result)})


// Promise class will not make synchronous, but it will help to make synchronus

function orderPizza(){

    return new Promise((resolve, reject)=>{
    setTimeout(()=>{
        resolve('Order ready')
    }, 3000)

    });
}


async function eatPizza(){ // async is keyword use to declear the asynchronus function

    console.log('STAR')

    let order = await orderPizza();  // awiat is the keyword it use to wait untill task completed
    console.log(order);

    console.log('STOP')
}

eatPizza();

