// fuction :
// a resuable block of code that performs a specific task.

function functionname(parameter) {
  // code to be execuited
}

function greet(name) {
  console.log(`hello, my frist function`);
}

greet();
// parameter.......... a variable that is listed inside the function definition
parameter1 = "Goodness";
parameter2 = "Grace";
function greet3(greet2) {
  console.log("Hello",  parameter1, parameter2);
}
greet3();

// greet3("Valerian", 474);

// RETURN STATEMENT:
// return statement is used to return a value from a function.

function add(a, b) {
  return a + b;
}
let result = add(1, 2);
console.log(result);
 
// objects
const person = {
  firstname:"Christian",
  lastname: "Clement",
  age: "22",
  address: "awka",
  occupation: "UNKOWN"
};

console.log(person.address);

const market={
  market1 : "eke awka",
  market2 : "nkwo amenyi",
  market3 : "onitsha",
}
  console.log(market.market3)