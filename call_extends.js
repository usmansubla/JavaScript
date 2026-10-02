class teacher{
    constructor(username,subject){
        this.username=username
        this.subject=subject
    }

    study(){
        console.log(`my name is ${this.username} and i teach ${this.subject}`);
        
    }

}


class student extends teacher{
    constructor(username,classR){
        super(username)
        this.classR=classR
    }
// stataic se ue  sabke ke liye accessible nhi hjota
    play(){
        // console.log(`my name is ${this.username} and i am in teach ${this.classR}`);
        console.log(this)
        
    }

}


const usman=new teacher("aman","science")
const subla=new student("aman","9th")
// usman.study()
subla.play()

// console.log(subla instanceof teacher)