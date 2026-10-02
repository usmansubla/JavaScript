const books = [
    {
        title: "The Great Gatsby",
        genre: "Classic",
        published: 1925,
        edition: 1
    },
    {
        title: "1984",
        genre: "Dystopian",
        published: 1949,
        edition: 2
    },
    {
        title: "Harry Potter and the Philosopher's Stone",
        genre: "Fantasy",
        published: 1997,
        edition: 3
    },
    {
        title: "The Hobbit",
        genre: "Fantasy",
        published: 1937,
        edition: 4
    },
    {
        title: "To Kill a Mockingbird",
        genre: "Classic",
        published: 1960,
        edition: 2
    },
    {
        title: "The Alchemist",
        genre: "Fiction",
        published: 1988,
        edition: 5
    },
    {
        title: "Dune",
        genre: "Science Fiction",
        published: 1965,
        edition: 3
    },
    {
        title: "Pride and Prejudice",
        genre: "Romance",
        published: 1813,
        edition: 1
    }
];


const userBooks= books.filter((items)=>items.genre==="Fantasy")
const user=books.map((a)=> a.published)
const bk=userBooks.map((item)=>item.published)
console.log(user);

// console.log(userBooks);
// console.log(bk);

const integers=[1,2,3,4,3]
integers.forEach((no)=>{

// console.log(no+10);
})


//filter mai jo condition true hogi wahi pass hogi

const inn=integers.map((nos)=>nos+11).map((no)=> no -1)
.filter((no)=> no<14 && no>11)
console.log(inn);



const numb=[1,22,3]
numb.reduce((acc,cv)=>{
    console.log(`valiue of acc is ${acc} and cv is ${cv}`);
    
    return acc+cv
},0)


const cources=[{cours:"js",price:1999},{cours:"py",price:19399},{cours:"cpp",price:11999}]

const kharcha=cources.reduce((acc,item)=>item.price+acc,0)
console.log(kharcha);
