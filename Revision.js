var names = ["John", "Doe", "Jane", "Doe"];
names[0] = "Kiran"; // OK
console.log(names[0]); // ["Kiran", "Doe", "Jane", "Doe"]
var cities = ["New York", "Los Angeles", "Chicago"];
console.log(cities[1].toUpperCase()); // LOS ANGELES
//using generics
var empNames = ["John", "Doe", "Jane", "Doe"];
var empAge = [25, 30, 35, 40];
var empInfo = ["John", 25, "Doe", null];
//multi type array
var values = [
    "John",
    25,
    "Doe",
    30,
    true,
];
//multi type array using generics
var values1 = [
    "John",
    "donld",
    "Doe",
    30,
    true,
];
var values2 = ["John", 25, "Doe", 30, true];
//Declaring an array and init
var names1;
names1 = ["John", "Doe", "Jane", "Doe"];
var employees = ["John", "Doe", "Jane", "Doe"];
employees.push("Kiran");
employees.pop();
//Index based for loop
for (var i = 0; i < employees.length; i++) {
    console.log(employees[i]);
}
// for in loop
for (var e in employees) {
    console.log(e);
}
for (var e in employees) {
    console.log(employees[e]);
}
//TypeScript String Literal Types
var click;
click = "click"; // OK
var hover;
hover = "hover"; // OK
