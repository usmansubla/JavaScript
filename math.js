// const obj=Object.getOwnPropertyDescriptor(Math,'PI')
// console.log(Math.PI);
// Math.PI=5
// console.log(Math.PI);
// console.log(obj);
// Object.defineProperty(Math,"PI",{
//    writable:true, 
//     enumerable: true

// }
// )

// Math.PI=7
// console.log(Math.PI);


const user={
    name:"usman",
    emaik:"usman!@gmail.com",
    pass:123
}

// console.log(Object.getOwnPropertyDescriptor(user,'name'))
Object.defineProperty(user,"emaik",{
    writable:false,
    enumerable:false,
    iterable:false
})
for (let key in user) {

    
   console.log(key)
    
    
}
// console.log(user);

(function chai(){
    console.log("usman");
    
})()
