function getFullName(firstName, lastName) {
    return firstName + " " + lastName;
  }
  
  function maxOfThree(a, b, c) {
    return Math.max(a, b, c);
  }
  
  function multiplyOrAdd(a, b, operation) {
    if (operation === "multiply") return a * b;
    if (operation === "add") return a + b;
    return null;
  }
  
  function includesJS(str) {
    return str.includes("JS");
  }
  
  function factorial(num) {
    let fact = 1;
    for (let i = 1; i <= num; i++) {
      fact *= i;
    }
    return fact;
  }
  