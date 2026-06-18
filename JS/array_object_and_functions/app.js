// //array
// let numbers = [1,2,3,4,5];
// console.log(numbers[0]);
// console.log(numbers[1]);
// console.log(numbers[2]);
// console.log(numebrs[3]);
// console.log(numbers[4]);

// let numbers =[1,2,3];
// console.log(typeof numbers);
// let mixedArray = [1,"hello", true, [1,2,3,]];
// console.log(mixedArray[3]);
// console.log(mixedArray.length);
// function greet() {
//     console.log("Hello world");
// }
// greet();
// let multiply = function(a,b){
//     return a*b;
// }
// let add = function(a,b){
//     return a+b;
// }
// let sub = function(a,b){
//     return a-b;
// }
// let div = function(a,b){
//     return a/b;
// }
// console.log(multiply(5,2));
// console.log(add(5,2));
// console.log(sub(5,2));
// console.log(div(5,2));



// let newarray=[1,2,3,4,5];
// let squatedarray= newarray.map(num)=>num*num





// // array data type
// let numbers = [1, 2, 3, 4, 5]
// console.log(numbers[0]); // 1
// console.log(numbers[1]) ;// 2
// console.log(numbers[2]) ;// 3
// console.log(numbers[3]) ;// 4
// console.log(numbers[4]) ;// 5
// // array with multiple data types
// let mixedArray = [1, 'hello', true, null, undefined, { name: 'John' }, [1, 2, 3]]
// console.log(mixedArray[0]) ;// 1
// console.log(mixedArray[1]) ; // 'hello'
// console.log(mixedArray[2]) ;// true
// console.log(mixedArray[3]) ;// { name: 'John' }
// console.log(mixedArray[4]) ;// [1, 2, 3]
// // to find the length of an array
// console.log(numbers.length) ;// 5??
// console.log(mixedArray.length) ;// 5
// // normal function with no parameters
// function greet() {
//     console.log('Hello, World!');
// }
// greet() ;// Hello, World!
// // normal function 
// function add(a, b) {
//     return a+b;
// }
// console.log(add(2, 3)) ;// 5
// // funtion expression
// let divide = function(a, b) {
//     return a/b;
// };
// console.log(divide(10, 2)) ;// 5
// // arrow function with no parameters
// let sayHi = () => {
//     console.log('Hi!');
// }
// sayHi(); // Hi!
// // arrow function with single parameters
// let square = x => x * x;
// console.log(square(5)) ;// 25
// // arrow function with multiple parameters
// let multiply = (a, b) => a * b;
// console.log(multiply(4, 5)) ;// 20  
//     // map reduce filter on objects students marks 
// let students = [
//     { name: 'Alice', marks: 85 },
//     { name: 'Bob', marks: 92 },
//     { name: 'Charlie', marks: 78 },
// ];
// // map to get the names of students
// let studentNames = students.map(student => student.name);
// console.log(studentNames) ;// ['Alice', 'Bob', 'Charlie']
// // filter to get students with marks greater than 80
// let topStudents = students.filter(student => student.marks > 80);
// console.log(topStudents) ;// [{ name: 'Alice', marks: 85 }, { name: 'Bob', marks: 92 }]




// let people = [
//   {name: "Alice", age: 30},
//   {name: "Bob", age: 25},
//   {name: "Charlie", age: 35}
// ];

// console.log(people[0].name); // Output: Alice
// console.log(people[1].age); // Output: 25
// console.log(people[2].name); // Output: Charlie

// for(let student of students) {
//   console.log(student.name + " is " + student.age + " years old.");   
// }
let company = {
  name: "Tech Corp",
  employees: ["Alice", "Bob", "Charlie"],
};
for(let employee of company.employees) {
  console.log(employee + " works at " + company.name);
}