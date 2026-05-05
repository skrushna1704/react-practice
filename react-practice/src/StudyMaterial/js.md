# JavaScript Interview Questions - Complete Guide

######################## JAVASCRIPT

##Que1:- What are the different data types in JavaScript?

##Ans:- 
JavaScript has two main categories of data types: primitive and non-primitive (reference types).

**Primitive Data Types:**
1. **Number** - Integer and floating-point numbers
2. **String** - Text data enclosed in quotes
3. **Boolean** - true or false values
4. **Undefined** - Variable declared but not assigned
5. **Null** - Intentional absence of value
6. **Symbol** - Unique identifier (ES6)
7. **BigInt** - Large integers (ES2020)

**Non-Primitive Data Types:**
1. **Object** - Collection of key-value pairs
2. **Array** - Ordered list of values
3. **Function** - Reusable code blocks

**Example:**
```javascript
// Primitive types
let num = 42;                    // Number
let str = "Hello";              // String
let bool = true;                // Boolean
let undef = undefined;          // Undefined
let nul = null;                 // Null

// Non-primitive types
let obj = { name: "John" };     // Object
let arr = [1, 2, 3];           // Array
let func = function() {};       // Function

console.log(typeof num);        // "number"
console.log(typeof obj);        // "object"
```

---

##Que2:- Explain var, let, and const - what are the differences?

##Ans:- 
var, let, and const are three ways to declare variables in JavaScript with different scoping and behavior.

**Key Differences:**

**var:**
- Function-scoped or globally-scoped
- Can be redeclared and reassigned
- Hoisted and initialized with undefined

**let:**
- Block-scoped
- Cannot be redeclared in same scope
- Can be reassigned
- Hoisted but not initialized (Temporal Dead Zone)

**const:**
- Block-scoped
- Cannot be redeclared or reassigned
- Must be initialized during declaration

**Example:**
```javascript
// var - function scoped
function example() {
    if (true) {
        var x = 10;
    }
    console.log(x); // 10 (accessible)
}

// let - block scoped
function example2() {
    if (true) {
        let y = 20;
    }
    // console.log(y); // ReferenceError (not accessible)
}

// const - cannot reassign
const z = 30;
// z = 40; // TypeError (cannot reassign)
```

---

##Que3:- What is hoisting in JavaScript?

##Ans:- 
Hoisting is JavaScript's behavior of moving variable and function declarations to the top of their containing scope during compilation, before code execution.

**Hoisting Rules:**
1. **var declarations** - Hoisted and initialized with undefined
2. **let/const declarations** - Hoisted but not initialized (Temporal Dead Zone)
3. **Function declarations** - Fully hoisted (can be called before declaration)

**Example:**
```javascript
// Variable hoisting
console.log(a); // undefined (not ReferenceError)
var a = 5;

// Function hoisting
console.log(hoistedFunc()); // "Hello!" (works!)

function hoistedFunc() {
    return "Hello!";
}

// let/const hoisting
// console.log(b); // ReferenceError (Temporal Dead Zone)
let b = 10;
```

---

##Que4:- Explain closures with an example

##Ans:- 
A closure is a function that has access to variables in its outer (enclosing) scope even after the outer function has returned. Closures preserve the lexical environment.

**Key Characteristics:**
1. **Lexical Scoping** - Inner function has access to outer function's variables
2. **Data Privacy** - Variables can be private to the closure
3. **State Preservation** - Variables maintain their values between function calls

**Example:**
```javascript
function outerFunction(x) {
    // Outer function's variable
    let outerVariable = x;
    
    // Inner function (closure)
    function innerFunction(y) {
        return outerVariable + y; // Access to outer variable
    }
    
    return innerFunction;
}

const closure = outerFunction(10);
console.log(closure(5)); // 15 (10 + 5)
```

---

##Que5:- What is the difference between == and ===?

##Ans:- 
The main difference between == (loose equality) and === (strict equality) is how they handle type coercion.

**== (Loose Equality):**
- Performs type coercion before comparison
- Converts operands to same type if different
- Can lead to unexpected results

**=== (Strict Equality):**
- No type coercion
- Compares both value and type
- More predictable and safer

**Example:**
```javascript
// Loose equality (==) - performs type coercion
console.log(5 == "5");        // true (string "5" converted to number 5)
console.log(true == 1);       // true (true converted to 1)
console.log(null == undefined); // true (special case)

// Strict equality (===) - no type coercion
console.log(5 === "5");       // false (different types)
console.log(true === 1);      // false (different types)
console.log(null === undefined); // false (different types)
```

---

##Que6:- What are falsy values in JavaScript?

##Ans:- 
Falsy values are values that evaluate to false when used in a boolean context. JavaScript has 8 falsy values.

**The 8 Falsy Values:**
1. **false** - Boolean false
2. **0** - Number zero
3. **-0** - Negative zero
4. **0n** - BigInt zero
5. **""** - Empty string
6. **null** - Null value
7. **undefined** - Undefined value
8. **NaN** - Not a Number

**Example:**
```javascript
// All falsy values
console.log(Boolean(false));    // false
console.log(Boolean(0));        // false
console.log(Boolean(""));       // false
console.log(Boolean(null));     // false
console.log(Boolean(undefined)); // false
console.log(Boolean(NaN));      // false

// Truthy values (everything else)
console.log(Boolean(1));        // true
console.log(Boolean("hello"));  // true
console.log(Boolean([]));       // true (empty array is truthy)
```

---

##Que7:- What are arrow functions and how do they differ from regular functions?

##Ans:- 
Arrow functions are a shorter syntax for writing function expressions in JavaScript, introduced in ES6. They have several key differences from regular functions.

**Key Differences:**
1. **Syntax** - Shorter, more concise syntax
2. **this binding** - Arrow functions don't have their own `this` (lexical this)
3. **arguments object** - Arrow functions don't have arguments object
4. **Hoisting** - Arrow functions are not hoisted
5. **Constructor** - Cannot be used as constructors

**Example:**
```javascript
// Regular function
function regularFunc(a, b) {
    return a + b;
}

// Arrow function
const arrowFunc = (a, b) => a + b;

// this binding difference
const obj = {
    name: "John",
    regular: function() {
        console.log(this.name); // "John" (this refers to obj)
    },
    arrow: () => {
        console.log(this.name); // undefined (this refers to global)
    }
};

obj.regular(); // "John"
obj.arrow();   // undefined
```

---

##Que8:- Explain call, apply, and bind methods

##Ans:- 
call, apply, and bind are methods that allow you to set the `this` context for a function and invoke it with different objects.

**Key Differences:**
1. **call()** - Invokes function immediately with individual arguments
2. **apply()** - Invokes function immediately with array of arguments
3. **bind()** - Returns a new function with bound `this` context

**Example:**
```javascript
const person = {
    name: "John",
    greet: function(greeting, punctuation) {
        return `${greeting}, I'm ${this.name}${punctuation}`;
    }
};

const anotherPerson = { name: "Jane" };

// call() - individual arguments
console.log(person.greet.call(anotherPerson, "Hello", "!")); 
// "Hello, I'm Jane!"

// apply() - array of arguments
console.log(person.greet.apply(anotherPerson, ["Hi", "."])); 
// "Hi, I'm Jane."

// bind() - returns new function
const boundGreet = person.greet.bind(anotherPerson);
console.log(boundGreet("Hey", "?")); 
// "Hey, I'm Jane?"
```

---

##Que9:- What is the difference between function declaration and function expression?

##Ans:- 
Function declaration and function expression are two different ways to define functions in JavaScript, with different hoisting behaviors.

**Function Declaration:**
- Hoisted completely (can be called before declaration)
- Must have a name
- Can be called anywhere in its scope

**Function Expression:**
- Only variable declaration is hoisted
- Can be anonymous or named
- Cannot be called before assignment

**Example:**
```javascript
// Function declaration - hoisted
console.log(declaredFunc()); // "Hello!" (works!)

function declaredFunc() {
    return "Hello!";
}

// Function expression - not hoisted
// console.log(expressedFunc()); // TypeError: expressedFunc is not a function
const expressedFunc = function() {
    return "World!";
};

console.log(expressedFunc()); // "World!" (works after assignment)
```

---

##Que10:- What are higher-order functions?

##Ans:- 
Higher-order functions are functions that either take other functions as arguments, return functions, or both. They enable functional programming patterns.

**Characteristics:**
1. **Accept functions as arguments** - Functions that take other functions as parameters
2. **Return functions** - Functions that return other functions
3. **Enable functional programming** - Allow for more modular and reusable code

**Example:**
```javascript
// Higher-order function that takes a function as argument
function higherOrderFunc(callback) {
    console.log("Before callback");
    callback();
    console.log("After callback");
}

// Function passed as argument
function sayHello() {
    console.log("Hello!");
}

higherOrderFunc(sayHello);
// Output:
// Before callback
// Hello!
// After callback

// Higher-order function that returns a function
function createMultiplier(factor) {
    return function(number) {
        return number * factor;
    };
}

const double = createMultiplier(2);
console.log(double(5)); // 10
```

---

##Que11:- Explain lexical scoping

##Ans:- 
Lexical scoping (also called static scoping) means that the scope of a variable is determined by where it is declared in the source code, not by where it is called from.

**Key Points:**
1. **Scope determined at write time** - Scope is fixed when code is written
2. **Inner functions have access to outer scope** - Functions can access variables from their containing scope
3. **Scope chain** - JavaScript looks up variables through the scope chain

**Example:**
```javascript
function outerFunction() {
    let outerVariable = "I'm outer";
    
    function innerFunction() {
        let innerVariable = "I'm inner";
        console.log(outerVariable); // Can access outer scope
        console.log(innerVariable); // Can access own scope
    }
    
    innerFunction();
    // console.log(innerVariable); // ReferenceError - cannot access inner scope
}

outerFunction();
// Output:
// I'm outer
// I'm inner
```

---

##Que12:- What is the event loop in JavaScript?

##Ans:- 
The event loop is JavaScript's mechanism for handling asynchronous operations. It manages the execution of code, callbacks, and events in a single-threaded environment.

**How it works:**
1. **Call Stack** - Executes synchronous code
2. **Web APIs** - Handle asynchronous operations (setTimeout, DOM events)
3. **Callback Queue** - Stores completed async operations
4. **Event Loop** - Moves callbacks from queue to stack when stack is empty

**Example:**
```javascript
console.log("1"); // Synchronous - goes to call stack

setTimeout(() => {
    console.log("2"); // Asynchronous - goes to callback queue
}, 0);

console.log("3"); // Synchronous - goes to call stack

// Output:
// 1
// 3
// 2 (executed after call stack is empty)
```

---

##Que13:- Explain Promises and Promise chaining

##Ans:- 
Promises are objects that represent the eventual completion or failure of an asynchronous operation. They provide a cleaner way to handle asynchronous code than callbacks.

**Promise States:**
1. **Pending** - Initial state, neither fulfilled nor rejected
2. **Fulfilled** - Operation completed successfully
3. **Rejected** - Operation failed

**Promise Chaining:**
- Allows you to chain multiple asynchronous operations
- Each `.then()` returns a new promise
- Errors can be caught with `.catch()`

**Example:**
```javascript
// Creating a Promise
const myPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("Success!");
    }, 1000);
});

// Promise chaining
myPromise
    .then(result => {
        console.log(result); // "Success!"
        return result + " Chained!";
    })
    .then(chainedResult => {
        console.log(chainedResult); // "Success! Chained!"
    })
    .catch(error => {
        console.log(error);
    });
```

---

##Que14:- What are async/await and how do they work?

##Ans:- 
async/await is syntactic sugar built on top of Promises that makes asynchronous code look and behave more like synchronous code.

**Key Points:**
1. **async** - Makes a function return a Promise
2. **await** - Pauses execution until Promise resolves
3. **Error handling** - Use try/catch blocks
4. **Sequential execution** - Code executes line by line

**Example:**
```javascript
// Async function
async function fetchData() {
    try {
        const response = await fetch('https://api.example.com/data');
        const data = await response.json();
        return data;
    } catch (error) {
        console.log('Error:', error);
    }
}

// Using async/await
async function main() {
    console.log("Starting...");
    const result = await fetchData();
    console.log("Data received:", result);
}

main();
```

---

##Que15:- What is the difference between Promise and Observable?

##Ans:- 
Promises and Observables are both used for handling asynchronous operations, but they have different characteristics and use cases.

**Promise:**
- Single value emission
- Eager execution (starts immediately)
- Not cancellable
- Built into JavaScript

**Observable:**
- Multiple value emissions over time
- Lazy execution (starts when subscribed)
- Cancellable
- Part of RxJS library

**Example:**
```javascript
// Promise - single value
const promise = new Promise((resolve) => {
    setTimeout(() => resolve("Promise result"), 1000);
});

promise.then(result => console.log(result));

// Observable - multiple values (RxJS)
import { Observable } from 'rxjs';

const observable = new Observable(observer => {
    observer.next("Value 1");
    observer.next("Value 2");
    observer.complete();
});

observable.subscribe(value => console.log(value));
```

---

##Que16:- How do you handle errors in async operations?

##Ans:- 
Error handling in async operations can be done using try/catch blocks with async/await, or .catch() with Promises.

**Methods:**
1. **try/catch with async/await** - Most readable approach
2. **.catch() with Promises** - Traditional Promise error handling
3. **Error boundaries** - For React applications

**Example:**
```javascript
// Using try/catch with async/await
async function handleAsyncError() {
    try {
        const response = await fetch('https://api.example.com/data');
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.log('Error caught:', error.message);
        return null;
    }
}

// Using .catch() with Promises
fetch('https://api.example.com/data')
    .then(response => response.json())
    .then(data => console.log(data))
    .catch(error => console.log('Error:', error.message));
```

---

##Que17:- What are template literals?

##Ans:- 
Template literals are string literals that allow embedded expressions and multi-line strings. They use backticks (`) instead of quotes.

**Features:**
1. **String interpolation** - Embed variables using ${}
2. **Multi-line strings** - No need for \n or concatenation
3. **Expression evaluation** - Can include any JavaScript expression

**Example:**
```javascript
const name = "John";
const age = 30;

// Template literal with interpolation
const message = `Hello, my name is ${name} and I am ${age} years old.`;
console.log(message); // "Hello, my name is John and I am 30 years old."

// Multi-line template literal
const multiLine = `
    This is a
    multi-line
    string.
`;
console.log(multiLine);
```

---

##Que18:- Explain destructuring assignment

##Ans:- 
Destructuring assignment is a JavaScript expression that allows you to unpack values from arrays or properties from objects into distinct variables.

**Types:**
1. **Array destructuring** - Extract values from arrays
2. **Object destructuring** - Extract properties from objects
3. **Default values** - Provide fallback values
4. **Rest operator** - Capture remaining elements

**Example:**
```javascript
// Array destructuring
const colors = ['red', 'green', 'blue'];
const [first, second, third] = colors;
console.log(first); // "red"

// Object destructuring
const person = { name: 'John', age: 30, city: 'New York' };
const { name, age } = person;
console.log(name); // "John"

// Default values
const { country = 'USA' } = person;
console.log(country); // "USA"
```

---

##Que19:- What are spread and rest operators?

##Ans:- 
Spread and rest operators use the same syntax (...) but serve different purposes depending on the context.

**Spread Operator (...):**
- Expands iterables (arrays, objects) into individual elements
- Used for copying, merging, or passing arguments

**Rest Operator (...):**
- Collects multiple elements into an array
- Used in function parameters or destructuring

**Example:**
```javascript
// Spread operator - expanding
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const combined = [...arr1, ...arr2];
console.log(combined); // [1, 2, 3, 4, 5, 6]

// Rest operator - collecting
function sum(...numbers) {
    return numbers.reduce((total, num) => total + num, 0);
}
console.log(sum(1, 2, 3, 4)); // 10

// Object spread
const obj1 = { a: 1, b: 2 };
const obj2 = { c: 3, d: 4 };
const merged = { ...obj1, ...obj2 };
console.log(merged); // { a: 1, b: 2, c: 3, d: 4 }
```

---

##Que20:- What are Map and Set in JavaScript?

##Ans:- 
Map and Set are new data structures introduced in ES6 that provide better alternatives to objects and arrays for specific use cases.

**Map:**
- Key-value pairs where keys can be any type
- Maintains insertion order
- Has size property
- Better performance for frequent additions/deletions

**Set:**
- Collection of unique values
- No duplicate values allowed
- Maintains insertion order
- Useful for removing duplicates

**Example:**
```javascript
// Map - key-value pairs
const myMap = new Map();
myMap.set('name', 'John');
myMap.set(1, 'one');
console.log(myMap.get('name')); // "John"
console.log(myMap.size); // 2

// Set - unique values
const mySet = new Set([1, 2, 2, 3, 3, 4]);
console.log(mySet); // Set {1, 2, 3, 4}
console.log(mySet.size); // 4
```

---

##Que21:- Explain modules (import/export) in ES6

##Ans:- 
ES6 modules provide a way to organize code into separate files and share functionality between them using import and export statements.

**Export Types:**
1. **Named exports** - Export specific functions/variables
2. **Default export** - Export one main thing per module
3. **Mixed exports** - Combine named and default exports

**Import Types:**
1. **Named imports** - Import specific exports
2. **Default imports** - Import default export
3. **Namespace imports** - Import all exports as an object

**Example:**
```javascript
// math.js - exporting
export const add = (a, b) => a + b;
export const subtract = (a, b) => a - b;
export default function multiply(a, b) {
    return a * b;
}

// main.js - importing
import multiply, { add, subtract } from './math.js';
console.log(add(2, 3)); // 5
console.log(multiply(2, 3)); // 6
```

---

##Que22:- How do you select elements in the DOM?

##Ans:- 
DOM element selection can be done using various methods provided by the document object. Each method returns different types of collections.

**Selection Methods:**
1. **getElementById()** - Select by ID (returns single element)
2. **getElementsByClassName()** - Select by class (returns HTMLCollection)
3. **getElementsByTagName()** - Select by tag (returns HTMLCollection)
4. **querySelector()** - CSS selector (returns first match)
5. **querySelectorAll()** - CSS selector (returns NodeList)

**Example:**
```javascript
// Select by ID
const element = document.getElementById('myId');

// Select by class
const elements = document.getElementsByClassName('myClass');

// Select by CSS selector
const firstElement = document.querySelector('.myClass');
const allElements = document.querySelectorAll('.myClass');

// Modern approach
const modernElement = document.querySelector('#myId');
console.log(modernElement);
```

---

##Que23:- What are event listeners and event delegation?

##Ans:- 
Event listeners are functions that respond to specific events on DOM elements. Event delegation is a technique where you attach a single event listener to a parent element to handle events for multiple child elements.

**Event Listeners:**
- Attach functions to specific events
- Can be added/removed dynamically
- Support multiple listeners per event

**Event Delegation:**
- Reduces memory usage
- Handles dynamically added elements
- Uses event bubbling

**Example:**
```javascript
// Event listener
const button = document.getElementById('myButton');
button.addEventListener('click', function(event) {
    console.log('Button clicked!');
});

// Event delegation
const list = document.getElementById('myList');
list.addEventListener('click', function(event) {
    if (event.target.tagName === 'LI') {
        console.log('List item clicked:', event.target.textContent);
    }
});
```

---

##Que24:- How do you prevent event bubbling?

##Ans:- 
Event bubbling is when an event propagates from the target element up through its parent elements. You can prevent this using the `stopPropagation()` method.

**Methods to prevent bubbling:**
1. **stopPropagation()** - Stops event from bubbling up
2. **stopImmediatePropagation()** - Stops event and other listeners on same element
3. **preventDefault()** - Prevents default browser behavior

**Example:**
```javascript
// HTML: <div id="parent"><button id="child">Click me</button></div>

const parent = document.getElementById('parent');
const child = document.getElementById('child');

parent.addEventListener('click', function() {
    console.log('Parent clicked');
});

child.addEventListener('click', function(event) {
    event.stopPropagation(); // Prevents bubbling to parent
    console.log('Child clicked');
});

// Clicking button will only log "Child clicked"
```

---

##Que25:- What is the difference between innerHTML and textContent?

##Ans:- 
innerHTML and textContent are both properties to get/set content of DOM elements, but they handle content differently.

**innerHTML:**
- Gets/sets HTML content including tags
- Can execute scripts (security risk)
- Preserves HTML formatting
- More powerful but potentially dangerous

**textContent:**
- Gets/sets only text content
- Strips HTML tags
- Safer (no script execution)
- Better for plain text

**Example:**
```javascript
const element = document.getElementById('myElement');

// innerHTML - includes HTML
element.innerHTML = '<strong>Hello</strong> World!';
console.log(element.innerHTML); // "<strong>Hello</strong> World!"

// textContent - only text
element.textContent = '<strong>Hello</strong> World!';
console.log(element.textContent); // "<strong>Hello</strong> World!" (as text)
```

---

##Que26:- How do you detect memory leaks in JavaScript?

##Ans:- 
Memory leaks occur when memory is allocated but never released. Common causes include global variables, event listeners, closures, and DOM references.

**Detection Methods:**
1. **Chrome DevTools** - Memory tab and Performance tab
2. **Heap snapshots** - Compare memory usage over time
3. **Performance monitoring** - Track memory usage patterns
4. **Code review** - Look for common leak patterns

**Example:**
```javascript
// Memory leak example
let globalArray = [];

function createLeak() {
    const largeArray = new Array(1000000).fill('data');
    globalArray.push(largeArray); // Never cleared
}

// Prevention
function createNoLeak() {
    const largeArray = new Array(1000000).fill('data');
    // Use and clear
    processData(largeArray);
    largeArray.length = 0; // Clear array
}

// Event listener leak
const button = document.getElementById('button');
button.addEventListener('click', handleClick);
// Remove when done: button.removeEventListener('click', handleClick);
```

---

##Que27:- What are Web Workers and when would you use them?

##Ans:- 
Web Workers allow you to run JavaScript code in background threads, separate from the main UI thread. This prevents blocking the main thread during heavy computations.

**When to use Web Workers:**
1. **Heavy computations** - Large data processing
2. **Image/video processing** - Manipulating media files
3. **Data parsing** - Processing large JSON/XML files
4. **Background tasks** - Non-UI related work

**Limitations:**
- Cannot access DOM directly
- Cannot use window object
- Communication via messages only

**Example:**
```javascript
// main.js
const worker = new Worker('worker.js');

worker.postMessage({ data: [1, 2, 3, 4, 5] });

worker.onmessage = function(event) {
    console.log('Result:', event.data); // "Sum: 15"
};

// worker.js
self.onmessage = function(event) {
    const data = event.data.data;
    const sum = data.reduce((total, num) => total + num, 0);
    self.postMessage(`Sum: ${sum}`);
};
```

---

##Que28:- How do you optimize JavaScript performance?

##Ans:- 
JavaScript performance optimization involves various techniques to make code run faster and use less memory.

**Optimization Techniques:**
1. **Minification** - Remove whitespace and shorten variable names
2. **Debouncing/Throttling** - Limit function execution frequency
3. **Lazy loading** - Load resources only when needed
4. **Code splitting** - Split code into smaller chunks
5. **Avoid memory leaks** - Proper cleanup of references

**Example:**
```javascript
// Debouncing - limit function calls
function debounce(func, delay) {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
}

// Usage
const debouncedSearch = debounce(function(query) {
    console.log('Searching for:', query);
}, 300);

// Throttling - execute at most once per interval
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Avoid creating objects in loops
// Bad
for (let i = 0; i < 1000; i++) {
    const obj = { value: i }; // Creates 1000 objects
}

// Good
const obj = {};
for (let i = 0; i < 1000; i++) {
    obj.value = i; // Reuses same object
}
```
