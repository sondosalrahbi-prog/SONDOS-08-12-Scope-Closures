// Task 10: once (Hard)
// Write a function that lets another function run only one time.
//
// - once(callback) returns a new function.
// - The first call runs callback. Every next call does nothing.
// - Call the new function three times. "Hi!" must be logged only once.
//
// Expected result:
// Hi!

const sayHi = () => console.log("Hi!");

// your code
function once(callback) {
    let flag = true;
    return function () {
        if (flag) {
            flag = false;
            return callback;
        } return "-";
    }
}

const runOnce = once("Hi");
console.log(runOnce())
console.log(runOnce())
console.log(runOnce())
console.log(runOnce())