// array

const myArr = [0,1,2,3,4,5,true,"Satyam"]

console.log(myArr[5]);


// array menthods



myArr.push(6)
console.log(myArr);

myArr.pop()
console.log(myArr);

myArr.unshift(05)
console.log(myArr);

myArr.shift()
console.log(myArr);



console.log(myArr.includes(8));

console.log(myArr.indexOf(true));



const st = myArr.join()
console.log(myArr);
console.log(st);




// slice and splice




console.log("A ",myArr)
const my1 = myArr.slice(1,3)

console.log(my1)
console.log("B ",myArr)



console.log("A ",myArr)
const my2 = myArr.splice(1,3)

console.log(my2)
console.log("B ",myArr)



