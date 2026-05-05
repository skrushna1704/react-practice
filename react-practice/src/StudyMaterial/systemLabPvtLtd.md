# JavaScript Fundamentals — Interview Preparation Guide

> A comprehensive, interview-ready deep dive into core JavaScript concepts with practical examples and common gotchas.

## 📋 Table of Contents

1. [Variable Declarations: `var` vs `let` vs `const`](#1-var-vs-let-vs-const)
2. [Hoisting in JavaScript](#2-hoisting-in-javascript)
3. [Equality Operators: `==` vs `===`](#3--vs-)
4. [Arrow Functions vs Regular Functions](#4-arrow-functions-vs-regular-functions)
5. [Closures](#5-closures)
6. [Additional Topics](#6-additional-topics)

---

## 1) `var` vs `let` vs `const`

### 🔍 **Key Differences Summary**

| Feature | `var` | `let` | `const` |
|---------|-------|-------|---------|
| **Scope** | Function-scoped | Block-scoped | Block-scoped |
| **Hoisting** | Hoisted & initialized to `undefined` | Hoisted but uninitialized (TDZ) | Hoisted but uninitialized (TDZ) |
| **Re-declaration** | ✅ Allowed (discouraged) | ❌ Not allowed | ❌ Not allowed |
| **Re-assignment** | ✅ Allowed | ✅ Allowed | ❌ Not allowed |

### 📝 **Detailed Explanation**

#### **Scope**
- **`var`**: Function-scoped (or global if declared outside a function)
- **`let` & `const`**: Block-scoped (limited to `{ ... }`)

#### **Hoisting & Initialization**
- **`var`**: Hoisted and initialized to `undefined` at the top of its scope
- **`let`/`const`**: Hoisted but **not initialized** (they're in the **Temporal Dead Zone (TDZ)** until the declaration line runs)

#### **Re-declaration**
- **`var`**: Can be re-declared in the same scope (discouraged)
- **`let`/`const`**: Cannot be re-declared in the same scope

#### **Re-assignment**
- **`var` and `let`**: Can be re-assigned
- **`const`**: Cannot be re-assigned (but if it's an object/array, its *contents* can change)

### 💡 **Practical Examples**

```javascript
function demo() {
  console.log(a); // undefined (var hoisted)
  // console.log(b); // ReferenceError (TDZ)
  // console.log(c); // ReferenceError (TDZ)

  var a = 1;
  let b = 2;
  const c = 3;

  if (true) {
    var x = 'var in block';
    let y = 'let in block';
  }

  console.log(x); // 'var in block' (leaked out of block)
  // console.log(y); // ReferenceError (block-scoped)
}
```

### 🎯 **Best Practices**

- **Default to `const`** for values that shouldn't be reassigned (safer by default)
- **Use `let`** when you *must* reassign
- **Avoid `var`** in modern code
- **Use `const` for objects/arrays** when you want to prevent reassignment but allow mutation

---

## 2) Hoisting in JavaScript

### 🔍 **What is Hoisting?**

During compilation, JavaScript moves declarations to the top of their scope. However, the behavior differs by declaration type:

| Declaration Type | Hoisting Behavior |
|------------------|-------------------|
| **Function Declarations** | Fully hoisted (can call before definition) |
| **`var` Declarations** | Name hoisted, value set to `undefined` |
| **`let`/`const`** | Name hoisted but **uninitialized** (TDZ) |

### 💡 **Practical Examples**

```javascript
// Function declarations - fully hoisted
foo();           // ✅ works (function declaration hoisted)
function foo() { 
  console.log('ok'); 
}

// var declarations - hoisted but undefined
console.log(v);  // undefined (var hoisted, initialized to undefined)
var v = 42;

// let/const - hoisted but in TDZ
console.log(l);  // ❌ ReferenceError (TDZ)
let l = 42;

console.log(k);  // ❌ ReferenceError (TDZ)
const k = 42;
```

### ⚠️ **Common Pitfall**

```javascript
if (!count) { // count is var-declared later -> hoisted as undefined -> condition true
  var count = 10; // not what you might expect
}
```

**Solution**: Use `let`/`const` to avoid such surprises.

### 🎯 **Key Takeaways**

- **Function declarations** are fully hoisted and can be called before definition
- **`var`** variables are hoisted but initialized to `undefined`
- **`let`/`const`** are hoisted but remain in Temporal Dead Zone until declaration
- **Always prefer `let`/`const`** to avoid hoisting-related bugs

---

## 3) `==` vs `===`

### 🔍 **Key Differences**

| Operator | Name | Behavior |
|----------|------|----------|
| `===` | **Strict Equality** | No type coercion; compares both **type** and **value** |
| `==` | **Loose Equality** | Performs **type coercion** first; then compares |

### 💡 **Practical Examples**

```javascript
// Basic comparisons
0 == false      // true  (type coercion: 0 → false)
0 === false     // false (different types)

'' == false     // true  (type coercion: '' → false)
'' === false    // false (different types)

// Tricky cases
'' == 0         // true  (both coerce to 0)
[] == ''        // true  (array → string → empty string)
[] == 0         // true  (array → string → number)
[0] == 0        // true  (array → string → number)

// Special cases
null == undefined   // true  (special rule)
null === undefined  // false (different types)

NaN == NaN      // false (NaN is never equal to anything)
NaN === NaN     // false (use Number.isNaN(NaN) → true)
```

### ⚠️ **Common Gotchas**

```javascript
// These might surprise you!
[] == ![]       // true  ([] == false → [] == 0 → 0 == 0)
[1] == 1        // true  ([1] → "1" → 1)
[1,2] == "1,2"  // true  (array → string)
```

### 🎯 **Best Practices**

- **Always prefer `===` and `!==`** for predictable comparisons
- **Use `==` only with deliberate reason** (e.g., `value == null` to match both `null` and `undefined`)
- **Be aware of type coercion rules** when using `==`
- **Use `Number.isNaN()`** instead of `== NaN` or `=== NaN`

---

## 4) Arrow Functions vs Regular Functions

### 🔍 **Syntax Comparison**

```javascript
// Arrow functions
const add = (a, b) => a + b;                    // concise body, implicit return
const addBlock = (a, b) => { return a + b; };   // block body, explicit return

// Regular functions
function add(a, b) { return a + b; }
const addExpr = function(a, b) { return a + b; };
```

### 📊 **Key Differences Summary**

| Feature | Arrow Functions | Regular Functions |
|---------|----------------|-------------------|
| **`this` binding** | Lexical (inherited) | Dynamic (call-based) |
| **`arguments`** | ❌ Not available | ✅ Available |
| **Constructors** | ❌ Cannot use `new` | ✅ Can use `new` |
| **`prototype`** | ❌ No prototype | ✅ Has prototype |
| **Generators** | ❌ Cannot be generators | ✅ Can be generators |
| **`super`** | ❌ No own `super` | ✅ Has own `super` |

### 💡 **Detailed Examples**

#### **1. `this` Binding**

```javascript
const obj = {
  id: 1,
  // Regular function - dynamic this
  reg() { 
    setTimeout(function(){ 
      console.log(this.id); // undefined/global (this is window/global)
    }, 0); 
  },
  // Arrow function - lexical this
  arr() { 
    setTimeout(() => { 
      console.log(this.id); // 1 (this is obj)
    }, 0); 
  }
};

obj.reg(); // undefined
obj.arr(); // 1
```

#### **2. `arguments` Object**

```javascript
// Regular function
function regularFunc() {
  console.log(arguments); // [1, 2, 3]
}

// Arrow function - use rest parameters instead
const arrowFunc = (...args) => {
  console.log(args); // [1, 2, 3]
};

regularFunc(1, 2, 3);
arrowFunc(1, 2, 3);
```

#### **3. Constructors**

```javascript
// Regular function - can be constructor
function Person(name) {
  this.name = name;
}
const person = new Person('John'); // ✅ Works

// Arrow function - cannot be constructor
const PersonArrow = (name) => {
  this.name = name;
};
// const person2 = new PersonArrow('John'); // ❌ TypeError
```

#### **4. Object Methods**

```javascript
const obj = {
  x: 10,
  // Bad: arrow function as method
  bad: () => this.x,   // undefined (this is global/window)
  
  // Good: regular function as method
  good() { 
    return this.x;     // 10 (this is obj)
  }
};
```

### 🎯 **When to Use What**

#### **Use Arrow Functions For:**
- ✅ Callbacks and event handlers
- ✅ Array methods (map, filter, reduce)
- ✅ Closures capturing `this`
- ✅ Small utility functions
- ✅ Promise chains

```javascript
// Great for callbacks
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(n => n * 2);

// Great for capturing this
class Component {
  constructor() {
    this.value = 42;
  }
  
  setupTimer() {
    setTimeout(() => {
      console.log(this.value); // 42 (lexical this)
    }, 1000);
  }
}
```

#### **Use Regular Functions For:**
- ✅ Object methods
- ✅ Constructors
- ✅ Generators
- ✅ Functions that need `arguments`
- ✅ Functions that need dynamic `this`

```javascript
// Object methods
const calculator = {
  result: 0,
  add(value) {        // Regular function
    this.result += value;
    return this;
  }
};

// Constructors
function User(name, email) {
  this.name = name;
  this.email = email;
}
```

---

## 5) Closures

### 🔍 **What is a Closure?**

A **closure** is formed when a function "remembers" variables from its **lexical scope** even after that outer function has finished executing.

**Key Points:**
- Closures capture variables by **reference**, not by value
- The inner function maintains access to the outer function's variables
- This creates a "private" scope for the inner function

### 💡 **Classic Example: Counter**

```javascript
function createCounter(start = 0) {
  let count = start;                 // captured by the inner function
  return function increment() {      // closure over `count`
    count += 1;
    return count;
  };
}

const counter = createCounter(5);
console.log(counter()); // 6
console.log(counter()); // 7
console.log(counter()); // 8
```

> **Note**: `increment` keeps a **reference** to `count`, not a copy. That's why the value persists between calls.

### 🏗️ **Practical Use Cases**

#### **1. Data Privacy / Encapsulation**

```javascript
function makeBankAccount() {
  let balance = 0;  // private variable
  
  return {
    deposit(amount) { 
      balance += amount; 
      return balance;
    },
    withdraw(amount) { 
      if (balance >= amount) {
        balance -= amount;
        return balance;
      }
      throw new Error('Insufficient funds');
    },
    getBalance() { 
      return balance; 
    }
  };
}

const account = makeBankAccount();
account.deposit(100);
console.log(account.getBalance()); // 100
// balance is not directly accessible - it's private!
```

#### **2. Function Factories**

```javascript
const makeMultiplier = m => x => x * m;
const double = makeMultiplier(2);
const triple = makeMultiplier(3);

console.log(double(10)); // 20
console.log(triple(10)); // 30
```

#### **3. Callbacks & Async Code**

```javascript
function delayedGreeter(name) {
  const greeting = `Hello, ${name}!`;  // captured by closure
  setTimeout(() => {
    console.log(greeting);  // still has access to greeting
  }, 1000);
}

delayedGreeter('Alice'); // "Hello, Alice!" after 1 second
```

#### **4. Module Pattern**

```javascript
const calculator = (function() {
  let result = 0;  // private state
  
  return {
    add(value) {
      result += value;
      return this;
    },
    multiply(value) {
      result *= value;
      return this;
    },
    getResult() {
      return result;
    },
    reset() {
      result = 0;
      return this;
    }
  };
})();

calculator.add(5).multiply(2).getResult(); // 10
```

### ⚠️ **Common Pitfall: Loop with Closures**

#### **The Problem**

```javascript
// ❌ All log '3' after loop ends
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}
// Output: 3, 3, 3
```

**Why?** All closures share the same `i` variable reference.

#### **Solutions**

```javascript
// ✅ Solution 1: Use let (block-scoped per iteration)
for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log(j), 0);
}
// Output: 0, 1, 2

// ✅ Solution 2: IIFE (Immediately Invoked Function Expression)
for (var k = 0; k < 3; k++) {
  ((kCopy) => {
    setTimeout(() => console.log(kCopy), 0);
  })(k);
}
// Output: 0, 1, 2

// ✅ Solution 3: bind() method
for (var l = 0; l < 3; l++) {
  setTimeout(function(l) {
    console.log(l);
  }.bind(null, l), 0);
}
// Output: 0, 1, 2
```

### 🎯 **Key Takeaways**

- **Closures capture variables by reference**, not by value
- **Use closures for data privacy** and encapsulation
- **Be careful with loops** - use `let` or IIFE to create separate closures
- **Closures are powerful** for creating function factories and modules
- **Memory consideration**: Closures keep references alive, so be mindful of memory usage

### 💾 **Memory Management Note**

Closures keep references to captured variables. Long-lived closures over large objects can contribute to higher memory usage. Clear references when no longer needed:

```javascript
function createLargeClosure() {
  const largeData = new Array(1000000).fill('data');
  
  return function processData() {
    // Process largeData...
    return 'processed';
  };
}

const processor = createLargeClosure();
// When done, set to null to help garbage collection
processor = null;
```

---

## 6) Additional Topics

### 🔄 **Event Loop & Asynchronous JavaScript**

#### **Call Stack, Web APIs, and Callback Queue**

```javascript
console.log('1'); // Call Stack

setTimeout(() => console.log('2'), 0); // Web API

Promise.resolve().then(() => console.log('3')); // Microtask Queue

console.log('4'); // Call Stack

// Output: 1, 4, 3, 2
```

**Execution Order:**
1. **Call Stack** (synchronous code)
2. **Microtask Queue** (Promises, queueMicrotask)
3. **Macrotask Queue** (setTimeout, setInterval, I/O)

### 🎯 **`this` Keyword**

#### **`this` Binding Rules**

```javascript
// 1. Default binding (global/window)
function globalFunc() {
  console.log(this); // window (browser) or global (Node.js)
}

// 2. Implicit binding (object method)
const obj = {
  name: 'John',
  greet() {
    console.log(this.name); // 'John'
  }
};

// 3. Explicit binding (call, apply, bind)
function greet() {
  console.log(this.name);
}

const person = { name: 'Alice' };
greet.call(person);    // 'Alice'
greet.apply(person);   // 'Alice'
const boundGreet = greet.bind(person);
boundGreet();          // 'Alice'

// 4. New binding (constructor)
function Person(name) {
  this.name = name;
}
const p = new Person('Bob'); // this = p
```

### 🔧 **Prototypes & Inheritance**

#### **Prototype Chain**

```javascript
function Animal(name) {
  this.name = name;
}

Animal.prototype.speak = function() {
  console.log(`${this.name} makes a sound`);
};

function Dog(name, breed) {
  Animal.call(this, name);
  this.breed = breed;
}

Dog.prototype = Object.create(Animal.prototype);
Dog.prototype.constructor = Dog;

Dog.prototype.bark = function() {
  console.log(`${this.name} barks!`);
};

const dog = new Dog('Buddy', 'Golden Retriever');
dog.speak(); // "Buddy makes a sound"
dog.bark();  // "Buddy barks!"
```

### 📦 **Modules (ES6)**

#### **Export/Import**

```javascript
// math.js
export const add = (a, b) => a + b;
export const subtract = (a, b) => a - b;

export default function multiply(a, b) {
  return a * b;
}

// main.js
import multiply, { add, subtract } from './math.js';
import * as math from './math.js';

console.log(add(2, 3));        // 5
console.log(multiply(2, 3));   // 6
console.log(math.subtract(5, 2)); // 3
```

### 🎨 **Destructuring**

```javascript
// Array destructuring
const [first, second, ...rest] = [1, 2, 3, 4, 5];
console.log(first, second, rest); // 1, 2, [3, 4, 5]

// Object destructuring
const { name, age, ...other } = { name: 'John', age: 30, city: 'NYC' };
console.log(name, age, other); // 'John', 30, { city: 'NYC' }

// Function parameters
function greet({ name, age = 18 }) {
  console.log(`Hello ${name}, you are ${age} years old`);
}
greet({ name: 'Alice' }); // "Hello Alice, you are 18 years old"
```

### 🔄 **Promises & Async/Await**

```javascript
// Promise
function fetchData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve('Data fetched!');
    }, 1000);
  });
}

fetchData()
  .then(data => console.log(data))
  .catch(error => console.error(error));

// Async/Await
async function getData() {
  try {
    const data = await fetchData();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}
```

---

## 🎯 **Interview Tips**

### **Common Interview Questions**

1. **"Explain the difference between `var`, `let`, and `const`"**
2. **"What is hoisting and how does it work?"**
3. **"When would you use `==` vs `===`?"**
4. **"Explain closures with an example"**
5. **"What's the difference between arrow functions and regular functions?"**
6. **"How does the event loop work?"**
7. **"Explain `this` binding in JavaScript"**

### **Key Points to Remember**

- ✅ **Always prefer `const`** unless you need to reassign
- ✅ **Use `===` for comparisons** unless you specifically need type coercion
- ✅ **Understand closures** - they're fundamental to JavaScript
- ✅ **Know when to use arrow vs regular functions**
- ✅ **Understand the event loop** for async programming
- ✅ **Practice explaining concepts** in simple terms

---

*This guide covers the fundamental JavaScript concepts commonly asked in interviews. Practice these concepts with real code examples and be ready to explain them clearly!*