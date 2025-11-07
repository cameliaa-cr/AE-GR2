var var1 = 1;     //deprecated variable
let var2 = 2;     //variable
const var3 = 3;   //constant (non-variable)

console.log(var1);

//
var1 = 5;
console.log(var1);

var2 = 5;
console.log(var2);

var3 = 5;
console.log(var3);  //error: const value cannot be modified
