let flag: boolean = true;
if (flag) {
  console.log("pass");
} else {
  console.log("fail");
}

let x: number = 10,
  y: number = 20;
if (x > y) {
  console.log("x is greater");
} else {
  console.log("y is greater");
}

let a: number = 500;
let b: number = 700;
let c: number = 300;
if (a > b && a > c) {
  //false && true. here && is short circuit operator
  console.log("a is greater");
} else if (b > c) {
  //true
  console.log("b is greater");
} else {
  //false
  console.log("c is greater");
}

 i = 100;
let j = 20;

i > j ? console.log("i is greater") : console.log("j is greater");
let browser: string = "chrome";
browser === "chrome"
  ? console.log("launch chrome")
  : browser == "firefox"
  ? console.log("launch firefox")
  : browser === "ie"
  ? console.log("launch ie")
  : console.log("please specify correct browser");
