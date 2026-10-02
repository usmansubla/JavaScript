const user={
    username:"usman",
    enail:"usman@gmail.com",
    getUser:function(){
        console.log(`The name of the user is ${this.username}`)
        console.log(this);
    }
}
// console.log(user.getUser())
// console.log(this);


function User(username,email,islogged){
this.username=username;
this.email=email
this.status=islogged

return this
}

const user1=new User("usman","usman@gmail.com",true)
const user2=new User("sublla","subla@gmail.com",false)
// console.log(user1.constructor);
console.log(user1);
console.log(user1 instanceof User);
// console.log(user2);
