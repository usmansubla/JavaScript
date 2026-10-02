const prom = new Promise((resolve, reject) => {
  setTimeout(() => {
    // console.log("DB connected successfully");
    // resolve()
  }, 2000);
});
prom.then(() => {
  // console.log("promise resolved");
});

const prom2 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve({ user: "usman", email: "usman@gmail.com" });
  });
});
prom2.then((user) => {
//   console.log(user.user);
});

const prom3 = new Promise((resolve, reject) => {
  setTimeout(() => {
    let errror = true;
    if (!errror) {
      resolve({ user: "usman", email: "usman@gmail.com" });
    } else {
      reject("Error:Something went wrong");
    }
  },1000);
});
prom3
  .then((user) => {
    // console.log(user);
    return user.user
  }).then((username)=>{
    // console.log(username);
    
  })
  .catch((error) => {
    // console.log(error);
  })
  .finally(()=>{
    // console.log("we are done finally");
    
  });


  const prom5 = new Promise((resolve, reject) => {
  setTimeout(() => {
    let errror = true;
    if (!errror) {
      resolve({ user: "usman", email: "usman@gmail.com" });
    } else {
      reject("Error:js went wrong");
    }
  },1000);
});

async function res() {
try {
        const response=await prom5
    // console.log(response);
} catch (error) {
    // console.log(error);
    
}
    
    
}
res()


async function req() {
 try {
   const response1=await fetch("https://api.github.com/users/hiteshchoudhary")
   const dat= await response1.json()
//    console.log(dat.bio);
   

 } catch (error) {
    
 }
}
req()


fetch("https://api.github.com/users/hiteshchoudhary")
.then((response)=>{
return response.json()
}).then((datya)=>{
    console.log(datya.location);
    
}).catch((error)=>{
    console.log("e;");
    
})