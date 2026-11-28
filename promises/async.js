async function test(){
    return "hello"
}
const data=test()
console.log(data)

test().then((data)=>console.log(data))