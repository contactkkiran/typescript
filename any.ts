// let something: any;
// something = 5;
// something = "kiran";
// something = true;
// something = null;
// something = undefined;

// let language: any[] = ["java", 100, "javascript"];
// language.push("python");
// language.push(200);
// console.log(language);

// function info(a: number, b: number): any {
//   if (a > b) {
//     return "greater";
//   } else {
//     return 100;
//   }
// }
// let result = info(5, 6);
// console.log(result);

function calculate(a: number, b: number): any {
  return "a" + b;
}

const sum: number = calculate(5, 10);
console.log(sum);

