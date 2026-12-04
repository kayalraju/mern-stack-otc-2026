//rest parameter 
// function sum(...numbers) {
//     return numbers.reduce((acc, curr) => acc + curr, 0);
// }

// console.log(sum(1, 2, 3, 4, 5,8,9,6,3)); // Output: 15


// function multiply(multiplier, ...numbers) {
//     return numbers.map(num => num * multiplier);
// }

// console.log(multiply(2, 1, 2, 3, 4)); // Output: [2, 4, 6, 8]

// //spread operator
// const arr1 = [1, 2, 3,5,6,9,9,85,4,3,2,1];

// const [a,d,...c] = arr1;

// const [...c] = arr1;


const employee={
    name:"Raju",
    age:28,
    address:"Kolkata",
    city:"Kolkata",
    country:"India"
}


const {name,...arg}=employee;

 console.log(name,arg); // Output: { age: 28, address: 'Kolkata', city: 'Kolkata', country: 'India' }


// console.log(c); // Output: [1, 2, 3]
// const arr2 = [4, 5, 6];
// const arr3 = [...arr1, ...arr2]; // Output: [1, 2, 3, 4, 5, 6]
// console.log(arr3);

// //spread operator with objects
// const obj1 = { a: 1, b: 2 };
// const obj2 = { c: 3, d: 4 };
// const obj3 = { ...obj1, ...obj2 };
// console.log(obj3); // Output: { a: 1, b: 2, c: 3, d: 4 }

