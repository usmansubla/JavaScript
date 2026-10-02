function user(username){
    this.username=username
}

function create(username,email,pass){
    // this.username=username
    user.call(this,username) // ye is function ka tthis use karta hai
    this.email=email,
    this.pass=pass
}
const usr1=new create("usman","usman@gmail.com",123)
console.log(usr1);
