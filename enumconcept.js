// ENUM : Enumerator : data types : holds a set of constants
// numeric
/// string
// heterogenuous
// numeric enum
var Browser;
(function (Browser) {
  Browser[(Browser["Firefox"] = 9)] = "Firefox";
  Browser[(Browser["IE"] = 12)] = "IE";
  Browser[(Browser["Safari"] = 30)] = "Safari";
  Browser[(Browser["Chrome"] = getVersion("Chrome") * 5)] = "Chrome";
})(Browser || (Browser = {}));
console.log(Browser.Chrome); //; 0
// console.log(Browser);
// console.log(Browser.Opera);
function getVersion(browserName) {
  if (browserName === "Chrome") {
    return 115;
  }
  return -1;
}
//String ENUM
var environment;
(function (environment) {
  environment["QA"] = "qa";
  environment["DEV"] = "dev";
  environment["STAGE"] = "stage";
  environment["PROD"] = "prod";
})(environment || (environment = {}));
console.log(environment.QA);
// heterogenuous ENUM
var Stutus;
(function (Stutus) {
  Stutus["ACTIVE"] = "active";
  Stutus[(Stutus["DEACTIVE"] = 1)] = "DEACTIVE";
  Stutus[(Stutus["PENDING"] = 2)] = "PENDING";
})(Stutus || (Stutus = {}));
console.log(Stutus);
