const user = {
  name: "John",
  age: 30,
};
console.log(user.name); // John
// Explicitly declaring symb as a symbol type
// let symb: symbol = Symbol("first");
let symb = Symbol("second");
// Creating another symbol
// const anotherSymbol = Symbol("second");
const anotherSymbol: symbol = Symbol("second");

// Assigning anotherSymbol to symb
symb = anotherSymbol; // ✅ No TypeScript error

console.log(symb === anotherSymbol); // true (since symbol now holds anotherSymbol)

//type annotation num:number , s: string
//type infereence num = 5 , s = "kiran"

let firstName: string = "John"; //Explicitly declaring type is called type annotation
let age: number = 5;
let isAdult: boolean = false;
let fName: string = "kiran";
let lname = "kiran"; //automatically figure out 'type'  at Run time it is called type inference

//null and undefined
let n: null = null;
let u: undefined = undefined;


let value: any;
value = 5;
value = "kiran";
value = true;

//Function Return Types

//Return type  : void -- RT
function printHello() {
  console.log("Hello");
}
//Return Types

//Return type  : string -- CT
function getAnyValue1(): string {
  return "Hello";
}
//Return type  : number -- CT
function getAnyValue2(): any {
  return 123;
}
//Return type  : Any -- CT
function getAnyValue3(): any {
  return "Hello";
}

//Return type  : Any -- CT
function getAnyValue4(): any {
  return true;
}


function addition1( a, b){
  return a+b;
}

function addition2( s1 :string , s2 :string){
  return s1 + s2;
}

addition2("Laasyavi","Aadya");
function addition3( a:number, b:number):number{
  return a+b;
}
addition1(5,6);