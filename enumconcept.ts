// ENUM : Enumerator : data types : holds a set of constants
// numeric
/// string
// heterogenuous

// numeric enum
enum Browser {
  Firefox = 9,
  IE = 12,
  Safari = 30,
  Chrome = getVersion("Chrome") * 5,
}

console.log(Browser.Chrome); //; 0
// console.log(Browser);
// console.log(Browser.Opera);

function getVersion(browserName: string): number {
  if (browserName === "Chrome") {
    return 115;
  }
  return -1;
}

//String ENUM
enum environment {
  QA = "qa",
  DEV = "dev",
  STAGE = "stage",
  PROD = "prod",
}
console.log(environment.QA);

// heterogenuous ENUM
enum Stutus {
  ACTIVE = "active",
  DEACTIVE = 1,
  PENDING,
}
console.log(Stutus)
