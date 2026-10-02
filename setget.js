class User{
    constructor(email,password){
        this.email=email
        this.password=password
    }
    set email(value){
        this._email=value
    }
    get email(){
        return this._email.toUpperCase()
    }

}
const user=new User("usman","abc")
console.log(user._email);


// thorugh functions

function user(username,emmail)
{
    this._username=username
    this._email=emmail

Object.defineProperty(this,"emmail",{
    set:function(value){
        this._email=value
    },
    get:function(){
        return this._email.toUpperCase()
    }
})


}
const chai=new user("usman","usman@gamil.com")
console.log(chai.emmail);
