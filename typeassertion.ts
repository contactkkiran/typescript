
//TSC
//1.using <>
//2.using as Keyword
let totalbill: any = 123;
let finalBill = <string>totalbill + 12;
console.log(finalBill);
let someValue: any = "This is a string";
let len = (someValue as String).length;
console.log(len);
let flagg: any = false;
if (flagg as boolean) {
  console.log("pass");
} else {
  console.log("fail");
}
