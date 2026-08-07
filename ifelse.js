var flag = true;
if (flag) {
    console.log("pass");
}
else {
    console.log("fail");
}
var x = 10, y = 20;
if (x > y) {
    console.log("x is greater");
}
else {
    console.log("y is greater");
}
var a = 500;
var b = 700;
var c = 300;
if (a > b && a > c) {
    //false && true. here && is short circuit operator
    console.log("a is greater");
}
else if (b > c) {
    //true
    console.log("b is greater");
}
else {
    //false
    console.log("c is greater");
}
var i = 100;
var j = 20;
i > j ? console.log("i is greater") : console.log("j is greater");
var browser = "chrome";
browser === "chrome"
    ? console.log("launch chrome")
    : browser == "firefox"
        ? console.log("launch firefox")
        : browser === "ie"
            ? console.log("launch ie")
            : console.log("please specify correct browser");
