//variables are containers .They are used to store data in a specific memory location
//To create a avariable we must declare specific key words.
//in modern javaScript we use 
//-let and const
// let number1 = 3;
// let number2 = 2;
// let sumOfNumber = number1 + number2;
// console.log(sumOfNumber);
// // console.log(number1 + number2);
// const PI = 22/7;
// console.log(PI);
// let radius = 2;
// let areaOfAcircle = PI * radius * radius;
// console.log(areaOfAcircle);
// console.log("The area of a circle with radius", radius , "is" , areaOfAcircle , "cm", ".");
// //using const: we use const for data that should never change(constant)
// const gravity = 9.81
// gravity = 10; // error! can not re-assign a const


// primitive data types.
// variables hold data and that data comes in different forms
//there are 5 primitive data types and these are
//strings , Number, Booleans, undefined, and Null
// primitive types overview
/*
*Data type                 Description
*Number                  intengers
*string                  text enclosed in quotes
*Booleans                 True or false
*Undefined              declared but not assigned
*Null                   Intentional empty value
*/  
/* let name = "Asaph"
let country = "uganda"
*/
//Booleans.represent two possible values eg think of light switch
// let isLightOn = true
// let isLightOff = false
/* type  undefined.if a variable is declared but not assigned a value; its
value is stricrtly undefined
 let firstName;
console.log(firstName); // undefined
Type Null. it represents an intentional empty or non existent value
let empty value = null; use this when you want to explicitly clear
a container
*/
let saying = "Hello world";
let isLightOn = true;
let isLightOff = false
let number = 20;
let firstName;

console.log(isLightOn, typeof  true);
console.log(isLightOff, typeof  false);
console.log(firstName, typeof firstName);
console.log(number, typeof number);
console.log(saying, typeof saying);
