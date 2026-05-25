console.log('Hello there');

// const name = "Matthew" //string
let number1 = 15 //number
let bool = true // or false
let random //undefined
let zero = null //nothing

let fruits = ['apple',12,'pear',16,'strawberry', true, false, undefined]

// object
let person ={
    //property/key:value
    name:'Matthew',
    age:25,
    hairType:'Curly'
}
//object.key = value
console.log(person.name) //dot notation
console.log(person["name"]) //bracket notation
// destructuring - variable name MUST have the SAME name as the key/property
let {hairType,name,age} = person
console.log(hairType);
console.log(age);
console.log(name);
console.log('My name is '+name+' age '+age+" and I have "+hairType+" hair")

// template literals
console.log(`My name is ${name} age ${age} and I have ${hairType} hair`)

// console.log(x++); //post increment
// console.log(x--); //post decrement
// console.log(++x); //pre increment
// console.log(--x); //pre decrement
let x = 10
let y= 10
console.log('10' !== x);

