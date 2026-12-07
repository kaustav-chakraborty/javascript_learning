let empname:string[]=['kaustav','Raj','Udaye']
empname.push('ram')
empname.push()
console.log(empname)
empname.forEach((name)=>{
    console.log(name)
})

let emp=empname[1]
console.log(emp?.toUpperCase())