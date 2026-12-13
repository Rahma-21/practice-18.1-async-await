// Task 1: asyncValue (Easy)
// Write an async function and see that it returns a promise.
//
// - Write an async function getGreeting() that returns "Hello, Aisha!".
// - Call it and log whether the result is a Promise (use instanceof Promise).
// - Use then to log the value.
//
// Expected result:
// true
// Hello, Aisha!

// your code
async function getGreeting() {
    return "Hello, Aisha!";
}

const getGreetingPromise = getGreeting();
console.log(getGreetingPromise instanceof Promise );
getGreetingPromise.then((v)=> console.log(v));
// getGreetingPromise.then(console.log);