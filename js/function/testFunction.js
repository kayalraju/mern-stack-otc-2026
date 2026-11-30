
//normal function
// function Add(a,b){
//     return a+b;
// }

// console.log(Add(10,20));


//arrow function
// const Multiply=(a,b)=>{
//     return a*b;
// }

// console.log(Multiply(10,20));

//annonymous function

// const Subtract=function(a,b=50,){
//     return a-b;
// }

// console.log(Subtract(10));



//callback function:A function passed as an argument to another function.

// function User(name){
//     console.log('my name is',name);

// }

// function getUser(callback){
//     const name='John';
//     callback(name);
// }

// getUser(User);

// higher order function: A function that takes another function as an argument or returns a function as a result.
// function add(num1, num2) {
//     return num1 + num2;
// }

// function multiply(num1, num2) {
//     return num1 * num2;
// }

// function calculate(num1, num2, callback) {
//     return callback(num1, num2);
// }

// console.log(calculate(2, 3, add));
// console.log(calculate(2, 3, multiply));