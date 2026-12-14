const name = "Satyam "
const repoCount = 35

// console.log(name + repoCount + " Value");

console.log(`Hello my name is ${name} and my repo count is ${repoCount}`);

const g = new String('Satyam - Kumar')
 

console.log(g[7]);
console.log(g.__proto__);


console.log(g.length);
console.log(g.toLowerCase())
console.log(g.toUpperCase())
console.log(g.toLocaleUpperCase())
console.log(g.charAt(3))
console.log(g.indexOf('t'))

const s = g.substring(0,4)
console.log(s);

const t = g.slice(-8,-1)
console.log(t);

const  d = "   Satyam   "
console.log(d);

console.log(d.trim());


const url = "https://satyam.com/satyam%21kumar"

console.log(url.replace('%21','-'));

console.log(url.includes('43'));

console.log(g.split("  "));





