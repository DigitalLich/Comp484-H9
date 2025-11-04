// Exercise 1: Complex Arithmetic and Standard Rules -----------------------
var calc = 3 + 5 * (10 / 2) - (8 - 4);
console.log(calc);
console.log("---------------------------------");

// Exercise 2: Case Sensitivity Test ---------------------------------------
var projectIdentifier = "Comp484";
var ProjectIdentifier = "JS_Advanced"; // <--It's not the same variable since JavaScript is case-sensitive

var projectIdentifier = "JS_Advanced"; // <--Actual Solution
console.log(projectIdentifier);
console.log("---------------------------------");

// Exercise 3: String Quoting Challenge ------------------------------------
var courseDescription = "The course is \"interactive\" and involves 'scripting' logic.";
console.log(courseDescription);
console.log("---------------------------------");

// Exercise 4: Escaping and Console Output ---------------------------------
var errorMessage = 'An internal server error occurred: \"Access Denied\"';
console.log(errorMessage);
console.log("---------------------------------");

// Exercise 5: Type Coercion with Non-Plus Operators -----------------------
var valueA = 10;
var valueB = "4";
var resultSubtraction = valueA - valueB;
var resultMultiplication = valueA * valueB;
console.log(resultSubtraction);
console.log(resultMultiplication);
console.log(typeof resultSubtraction);
console.log(typeof resultMultiplication);
console.log("---------------------------------");

// Exercise 6: Understanding `null` and `undefined` Types -----------------
var unassignedVar;
var explicitNull = null;
console.log(typeof unassignedVar); 
console.log(typeof explicitNull);
console.log("---------------------------------");

/*
    The `typeof` operator returns "object" for `null` because
    the null data type is the intentional absence of an object value.
    It also helps when we want to leave a variable empty but not undefined.
*/

// Exercise 7: Boolean Assignment and Type Identification -----------------
var isBlocking = true;
console.log(typeof isBlocking);
isBlocking = "true";
console.log(typeof isBlocking);
console.log("---------------------------------");

// Exercise 8: Invalid Variable Naming ------------------------------------
/*
var 2cool = 1;   <-- An identifier cannot start with a number.
var my var = 1;  <-- An identifier cannot contain spaces.
var my-name = 1; <-- A hyphen is not allowed in identifiers. It will be interpreted as a subtraction).
*/

// Exercise 9: Chained Shorthand Arithmetic -------------------------------
var counterValue = 50;
counterValue /= 5;
counterValue -= 3;
console.log(counterValue);
console.log("---------------------------------");

// Exercise 10: Prefix vs. Postfix Unary Operators -------------------------
var x = 10;
// Postfix: It returns the value before incrementing
var y_post = x++;
console.log(y_post, x);

x = 10;
// Prefix: It increments first and then returns the incremented value
var z_pre = ++x;
console.log(z_pre, x);
console.log("---------------------------------");

// Exercise 11: Loose Equality and Coercion --------------------------------
var testNumber = 0;
var testBoolean = false;
if (testNumber == testBoolean) {
    console.log("0 == false is true with loose equality due to coercion.");
}
/*
    Explanation:
    With '==' operator, JavaScript coerces operands.
    False becomes 0, so 0 == 0 → true.
*/
console.log("---------------------------------");

// Exercise 12: Strict Inequality Test --------------------------------------
var versionA = 10.0;
var versionB = "10.0";
if (versionA !== versionB) {
    console.log("versionA and versionB are not strictly equal.");
} else {
    console.log("versionA and versionB are strictly equal.");
}
console.log("---------------------------------");

// Exercise 13: Logical OR and AND Combination ------------------------------
var isLoggedIn = true;
var isSubscriber = false;
var isTrialExpired = false;

if ((isLoggedIn && isSubscriber) || (isLoggedIn && !isTrialExpired)) {
    console.log("Access granted.");
} else {
    console.log("Access denied.");
}
console.log("---------------------------------");

// Exercise 14: Simulating XOR using Nested Conditionals -------------------
var conditionA = true;
var conditionB = false;

if ((conditionA || conditionB) && !(conditionA && conditionB)) {
    console.log("XOR Success");
} else {
    console.log("XOR Fail");
}
console.log("---------------------------------");

// Exercise 15: Converting IF/ELSE to Ternary Operator ----------------------
var scriptLoadType = "deferred";
var loadStatus;
if (scriptLoadType === "deferred") {
    loadStatus = "Non-blocking";
} else {
    loadStatus = "Potentially Blocking";
}
console.log(loadStatus);

// Ternary-only version:
var loadStatusTernary = (scriptLoadType === "deferred") ? "Non-blocking" : "Potentially Blocking";
console.log(loadStatusTernary);
console.log("---------------------------------");

// Commenting and Code Structure --------------------------------------------
/*
    It calculates the time taken by the browser to parse HTML
    and execute JavaScript for a given page or component, potentially
    using performance timing APIs or manual timestamps.
*/
function calculateRenderTime() {
    // Implementation here
}

// Exercise 17: Date Object Formatting Challenge (MM/DD/YYYY) ---------------
var today = new Date();
var month = today.getMonth() + 1;
var day = today.getDate();
var year = today.getFullYear();

var mm = (month < 10) ? ("0" + month) : ("" + month);
var dd = (day < 10) ? ("0" + day) : ("" + day);

var formattedDate = "Today is " + mm + "/" + dd + "/" + year;
console.log(formattedDate);
console.log("---------------------------------");

// Exercise 18: Mixed Type Arithmetic Explanation ---------------------------
var val1 = 20;
var val2 = "5";
var sumResult = val1 + val2;   // "205" due to string concatenation in "+"" operator
var diffResult = val1 - val2;  // 15 due to numeric coercion in operators like '-', '*', '/'
console.log(sumResult);
console.log(diffResult);
console.log("---------------------------------");

// Exercise 19: Conditional based on Type Check
var dataInput = 484;
if (typeof dataInput === "number") {
    console.log("Input is numeric.");
} else {
    dataInput = true;
    console.log(typeof dataInput);
}
console.log("---------------------------------");

// Exercise 20: Simulating DOM Manipulation Timing Failure (Conceptual)
/*
    It may run before the <body> has bee parsed.
    Accessing document.body or elements that do not yet exist
    can then produce errors like: "Cannot set property 'innerHTML' of null"
    because the target node is not available at execution time.
*/
var header = document.createElement("h1");
header.textContent = "Interactive Layer Loaded";
document.body.appendChild(header);