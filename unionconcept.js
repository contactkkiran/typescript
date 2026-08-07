var userids;
userids = 123;
userids = "kiran";
function getUserInfo(customerId) {
    if (typeof customerId === "number")
        return customerId + "_kiran";
    else if (typeof customerId === "string")
        return customerId + "_kiran";
    return "Unknown"; //never
}
console.log(getUserInfo(123));
console.log(getUserInfo("automation"));
