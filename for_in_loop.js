const fruits={
    apple:"red",
    orange:"orange",
    strawberry:"pink"
}
for(const fruit in fruits){
    // console.log(`${fruit}:${fruits[fruit]}`) 
    
    
}
// console.log(fruits)

// for in loop mai array ka index print hoga value nahi wo for of loop mai hoga


const states=new Map()
states.set("jk","jammukashmir")
states.set("mp","madhya pradesh")

for(const i in states){
    // console.log(i)
}


const languages=[
    {js:"javascript",
        difficulty:"medium"
    },
    {js:"python",
        difficulty:"easy"
    },
    {js:"c++",
        difficulty:"hard"
    }
    

]

languages.forEach((index)=>{
    console.log(Object.keys(index)[1])
})

const apple=["red","orange","brown"]
apple.forEach((value, index,arrr)=>{
    console.log(value,index,arrr)
})

languages.forEach((a)=>{
    const o=Object.keys(a)[0]
    console.log(o);
    
})

