if(false){
    console.log("I am not execute")
}

let age = 25;
// if(age<19 && age>0){
//     console.log("Teen age")
// }else{
//     console.log("Adult age")
// }
    
if(age<19 && age>0){
    if(typeof(age) == "number"){
        console.log("Teen age")
    }else{
        console.log("Invalid age")
    }
}else if(age>19 && age!=0 && age<99){
    if(typeof(age) == "number"){
        console.log("Adult age")
    }else{
        console.log("Invalid age")
    }
}else{
    console.log("Invalid age")
}  


console.log("I am execute")