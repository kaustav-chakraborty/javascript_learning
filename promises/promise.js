const promise=new Promise((resolve,reject)=>{
  resolve('promise is successfull')
})
console.log(promise)

promise.then((message)=>{
    console.log(message)

})
.catch((error)=>{
   console.log(error)
})

const promise2=new Promise((resolve,reject)=>{
    resolve({username:'kaustav',pass:123})
})
promise2.then((data)=>{
    console.log(data.username)
    console.log(data.pass)
})

const promise3=new Promise((resolve,reject)=>{
    resolve(10)
})
promise3.then((number)=>{
    return number*2
})
.then((no)=>{
    console.log(no)
})