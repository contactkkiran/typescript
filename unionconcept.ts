let userids: string | number;
userids = 123;
userids = "kiran";

function getUserInfo(customerId: string | number): string | number {
  if (typeof customerId === "number") return customerId + "_kiran";
  else if (typeof customerId === "string") return customerId + "_kiran";
  return "Unknown"; //never
}

console.log(getUserInfo(123));
console.log(getUserInfo("automation"));
