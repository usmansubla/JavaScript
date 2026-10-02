function mult(num){
    return num*5
}
mult.pp=3
console.log(mult(5))
console.log(mult.pp)


// const subla=new usman("mohammad",22550067)
// console.log(subla);

function usman(name,rno){
    this.name=name
    this.Rollno=rno
}


usman.prototype.hello=function(){
    console.log(`hi my name is ${this.name} and my nrno is ${this.Rollno}`);

    
}

const user3=new usman("usman",22550067)
const user4=new usman("subla",22550069)
user3.hello()
user4.hello()
console.log(user3);

