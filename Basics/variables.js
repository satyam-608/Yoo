const accountId = 144553
let accountEmail = "satya@gmail.com"
var accountPassword = "234567"
accountCity = "Jaipur"
let accountState;

// accountId = 334
accountEmail = "abc@gmail.com"
accountPassword = "7598475"
accountCity = "Delhi"

console.log(accountId);

/* Prefer not to use var because of issue in block scope and functinal scope*/


console.table([accountEmail,accountId,accountPassword,accountCity,accountState])
