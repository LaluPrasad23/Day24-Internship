let greetExpr = function() {
  console.log("Greetings from function expression!");
};

let squareExpr = function(num) {
  return num * num;
};

let rectangleArea = function(length, width) {
  return length * width;
};

let isPalindrome = function(str) {
  let reversed = str.split('').reverse().join('');
  return str === reversed;
};

let reverseString = function(str) {
  return str.split('').reverse().join('');
};
