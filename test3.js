let arr = [1, 2, 3, 43, ["usman"], ["subla"]];


function merge(){
    let result=[]

for(let item of arr){
    if(Array.isArray(item)){
        for(let value of item){
            result.push(value)
        }
    }
    else{
        result.push(item)
    }
}
console.log(result)
}
console.log(merge())