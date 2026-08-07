//Tuple fixed size array, order matters
//Tuplpe vs Array
//array : dymanic size : run time more values can be added

let person: [string, number, boolean] = ["John", 25, true];

console.log(person[0]); // John
console.log(person[1]); // 25
console.log(person[2]); // true

let data: [string, number][] = [
  ["John", 25],
  ["Doe", 30],
  ["Jane", 35],
  ["Doe", 40],
  ["Kiran", 45],
];
data.push(["kanumuri", 50]);
console.log(data[0]); // John
console.log(data[0][0]); // John
console.log(data[0][1]); // 25
console.log(data)
