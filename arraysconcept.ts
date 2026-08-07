let names: string[] = ["John", "Doe", "Jane", "Doe"];
names[0] = "Kiran"; // OK
console.log(names[0]); // ["Kiran", "Doe", "Jane", "Doe"]
let cities: string[] = ["New York", "Los Angeles", "Chicago"];
console.log(cities[1].toUpperCase()); // LOS ANGELES
//using generics
let empNames: Array<string> = ["John", "Doe", "Jane", "Doe"];
let empAge: Array<number> = [25, 30, 35, 40];
let empInfo: Array<any> = ["John", 25, "Doe", null];

//multi type array
let values: (string | string | number | boolean)[] = [
  "John",
  25,
  "Doe",
  30,
  true,
];

//multi type array using generics

let values1: Array<string | number | boolean> = [
  "John",
  "donld",
  "Doe",
  30,
  true,
];
let values2: Array<string | number | boolean> = ["John", 25, "Doe", 30, true];

//Declaring an array and init

let names1: Array<string>;
names1 = ["John", "Doe", "Jane", "Doe"];

let employees: Array<string> = ["John", "Doe", "Jane", "Doe"];
employees.push("Kiran");
employees.pop();
//Index based for loop
for (let i = 0; i < employees.length; i++) {
  console.log(employees[i]);
}

// for in loop
for (let e in employees) {
  console.log(e);
}

for (let e in employees) {
  console.log(employees[e]);
}

//TypeScript String Literal Types
let click: "click";
click = "click"; // OK
let hover: "hover";
hover = "hover"; //

let numbers: number[] = [1, 2, 3, 4, 5];
for (let num of numbers) {
  console.log(num);
}

let candidates: string[] = ["Alice", "Bob", "Charlie"];
for (let candidate of candidates) {
  console.log(candidate);
}
