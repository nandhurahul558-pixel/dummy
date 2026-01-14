let marks=[45,67,34,12]
let users = ['arun','amal','anu','neena']
let stud1 = ['arun',47,'pass']

marks[4]=100
marks[10]= 1000
console.log(marks)
// deletion
delete marks[0]
console.log(`marks array after deletion ${marks}`);
marks.push(67)
console.log(`marks array after pushing ${marks}`);
marks.pop()
console.log(`marks array after pop ${marks}`);
marks.shift()
console.log(`marks array after shifting ${marks}`);
marks.unshift(10)
console.log(`marks array after unshifting ${marks}`);
fee_collected=[4500,4200,3000,3500,2800,3500]
let sum = 0
for(let i=0;i<fee_collected.length;i++){
    sum= sum+  fee_collected[i] 
}
console.log(`The sum is ${sum}`)

// for of loop --> used with arrays to access without depending on index

for (fee of fee_collected){
    console.log(fee);
}