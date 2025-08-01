let globalVar = "I am global";

function useGlobal() {
  console.log(globalVar);
}

function localScope() {
  let localVar = "I am local";
}
// console.log(localVar); // ReferenceError

function counter() {
  let count = 0;
  count++;
  console.log(count);
}

function funcA() {
  let name = "Alice";
  console.log(name);
}

function funcB() {
  let name = "Bob";
  console.log(name);
}

let globalNumber = 10;
function modifyGlobal() {
  globalNumber += 5;
}
console.log(globalNumber);
modifyGlobal();
console.log(globalNumber);
