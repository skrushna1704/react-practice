### Question 1: What is React and why is it used?

**Ans:** React is a JavaScript library developed by Facebook (now Meta) for building user interfaces, particularly web applications. It's designed to create reusable UI components and manage the state of applications efficiently.

**Definition:** React is a declarative, efficient, and flexible JavaScript library for building user interfaces, especially single-page applications (SPAs) and complex web applications.

**Key Features:**

**1. Component-Based Architecture:**
- **Reusable Components:** Build once, use anywhere
- **Modular Design:** Break UI into smaller, manageable pieces
- **Composition:** Combine components to create complex UIs

**2. Virtual DOM:**
- **Performance:** Faster rendering than direct DOM manipulation
- **Efficiency:** Only updates changed parts of the DOM
- **Optimization:** Reduces browser reflow and repaint

**3. Declarative Programming:**
- **Readable Code:** Describe what the UI should look like
- **Predictable:** Same input always produces same output
- **Maintainable:** Easier to debug and modify

**4. One-Way Data Flow:**
- **Predictable:** Data flows down from parent to child
- **Controlled:** State changes are managed centrally
- **Debugging:** Easier to track data changes

**5. JSX (JavaScript XML):**
- **Syntax Extension:** Write HTML-like code in JavaScript
- **Component Definition:** Define components using familiar syntax
- **Type Safety:** Better error checking and debugging

----------------------------------------------------------------------------------

### Question 2: What is JSX and why do we use it?

**Ans:** JSX (JavaScript XML) is a syntax extension for JavaScript that allows you to write HTML-like code directly in JavaScript. It's used in React to define the structure and appearance of components in a more readable and intuitive way.

**Definition:** JSX is a syntax extension that lets you write HTML-like code in JavaScript, making it easier to create and manage the structure of React components.

**Key Features:**

**1. HTML-like Syntax:**
- **Familiar:** Uses familiar HTML tags and attributes
- **Readable:** Easy to understand and maintain
- **Intuitive:** Natural way to describe UI structure

**2. JavaScript Expression Support:**
- **Dynamic Content:** Embed JavaScript expressions using `{}`
- **Conditional Rendering:** Use JavaScript logic for conditional display
- **Event Handling:** Attach JavaScript functions to events

**3. Component Composition:**
- **Nested Components:** Combine multiple components
- **Props Passing:** Pass data between components
- **Reusability:** Create reusable component structures

**4. Type Safety:**
- **Compile-time Checking:** Catch errors during development
- **Better Debugging:** Clearer error messages
- **IDE Support:** Better autocomplete and IntelliSense

**JSX Examples:**

**1. Basic JSX:**
```javascript
// Simple JSX element
const element = <h1>Hello, World!</h1>;

// JSX with attributes
const element = <div className="container" id="main">Content</div>;

// JSX with children
const element = (
    <div>
        <h1>Title</h1>
        <p>Description</p>
    </div>
);
```

**2. JavaScript Expressions:**
```javascript
// Variables in JSX
const name = "Krushna";
const element = <h1>Hello, {name}!</h1>;

// Calculations in JSX
const a = 5;
const b = 10;
const element = <p>The sum is {a + b}</p>;

// Function calls in JSX
function formatName(user) {
    return user.firstName + ' ' + user.lastName;
}

const user = { firstName: 'Krushna', lastName: 'Gaikwad' };
const element = <h1>Hello, {formatName(user)}!</h1>;
```

**3. Conditional Rendering:**
```javascript
// Conditional rendering with if-else
function Greeting({ isLoggedIn }) {
    if (isLoggedIn) {
        return <h1>Welcome back!</h1>;
    } else {
        return <h1>Please sign in.</h1>;
    }
}

----------------------------------------------------------------------------------
### Question 3: What's the difference between React elements and React components?

**Ans:** React elements are plain JavaScript objects that describe what you want to see on the screen, while React components are functions or classes that return React elements. Elements are the building blocks, and components are the factories that create them.

----------------------------------------------------------------------------------

### Question 4: What are props in React and how do you use them?

**Ans:** Props (short for properties) are a way to pass data from parent components to child components in React. They are read-only and help make components reusable and configurable.

**Definition:** Props are inputs to React components that allow parent components to pass data down to child components, making them dynamic and reusable.

**Key Characteristics:**

**1. Read-only:**
- **Immutable:** Cannot be modified by child components
- **One-way Data Flow:** Data flows from parent to child
- **Predictable:** Same props always produce same output

**2. Reusability:**
- **Configurable:** Same component with different props
- **Flexible:** Can pass any type of data
- **Composable:** Combine multiple props for complex behavior

**3. Type Safety:**
- **PropTypes:** Runtime type checking
- **TypeScript:** Compile-time type checking
- **Default Values:** Fallback values when props are missing

const Welcome=()=>{
    return(
    <div>
        <Child name={"krushna"} age={25}/>
    </div>
    )
}

const Child=({name, age})=>{
    return(
        <h1>`my name is ${name } and age is ${age}`</h1>
    )
}


----------------------------------------------------------------------------------

### Question 5: What is state in React?

**Ans:** State in React is a built-in object that stores component-specific data that can change over time. It's used to manage dynamic data that affects the component's rendering and behavior.

**Definition:** State is a JavaScript object that holds information about the component's current situation and can be updated to trigger re-renders when the data changes.

**Key Characteristics:**

**1. Mutable:**
- **Can Change:** State can be updated using setState or useState
- **Triggers Re-render:** Changes cause component to re-render
- **Local to Component:** Each component has its own state

**2. Asynchronous:**
- **Updates are Async:** State updates don't happen immediately
- **Batched Updates:** Multiple updates are batched together
- **Functional Updates:** Use functions for state updates
**State in Functional Components (Hooks):**

**1. useState Hook:**
import { useState } from 'react';

function Counter() {
    const [count, setCount] = useState(0);
    
    return (
        <div>
            <p>Count: {count}</p>
            <button onClick={() => setCount(count + 1)}>
                Increment
            </button>
        </div>
    );
}

----------------------------------------------------------------------------------

### Question 6: How do you handle events in React?

**Ans:** Events in React are handled using event handlers, which are functions that are called when specific events occur. React uses a synthetic event system that wraps native browser events for consistency across browsers.

**Definition:** Event handling in React involves creating functions that respond to user interactions and attaching them to JSX elements using camelCase event names.

**Key Characteristics:**

**1. Synthetic Events:**
- **Cross-browser:** Consistent behavior across browsers
- **Normalized:** Events are normalized for consistency
- **Pooled:** Events are pooled for performance

**2. Event Naming:**
- **camelCase:** Use camelCase for event names (onClick, onChange)
- **JSX Syntax:** Event handlers are passed as props
- **Function References:** Pass function references, not function calls

**3. Event Object:**
- **SyntheticEvent:** React wraps native events
- **Persistent:** Use event.persist() to access after async operations
- **Methods:** Same methods as native events (preventDefault, stopPropagation)

**Basic Event Handling:**

**1. Click Events:**
function Button() {
    const handleClick = () => {
        console.log('Button clicked!');
    };
    
    return <button onClick={handleClick}>Click me</button>;
}

// Inline event handler
function Button() {
    return (
        <button onClick={() => console.log('Button clicked!')}>
            Click me
        </button>
    );
}

----------------------------------------------------------------------------------

### Question 7: What is the significance of keys in React lists?

**Ans:** Keys in React lists are special attributes that help React identify which items have changed, been added, or removed. They are crucial for efficient rendering and maintaining component state correctly.

**Definition:** Keys are unique identifiers that React uses to track list items and optimize the rendering process by minimizing DOM manipulations.

**Why Keys are Important:**

**1. Performance Optimization:**
- **Efficient Updates:** React can quickly identify which items changed
- **Minimal DOM Manipulation:** Only updates changed elements
- **Faster Rendering:** Reduces unnecessary re-renders

**2. State Preservation:**
- **Component State:** Maintains state of individual list items
- **Form Inputs:** Preserves input values during re-renders
- **Focus Management:** Maintains focus on correct elements

**3. Correct Re-rendering:**
- **Item Identification:** React knows which item corresponds to which component
- **Order Changes:** Handles reordering of list items correctly
- **Additions/Removals:** Efficiently handles dynamic list changes

**Basic Example:**

function TodoList() {
    const [todos, setTodos] = useState([
        { id: 1, text: 'Learn React', completed: false },
        { id: 2, text: 'Build App', completed: true },
        { id: 3, text: 'Deploy App', completed: false }
    ]);
    
    return (
        <ul>
            {todos.map(todo => (
                <li key={todo.id}>
                    {todo.text}
                </li>
            ))}
        </ul>
    );
}

----------------------------------------------------------------------------------

### Question 8: What is the difference between controlled and uncontrolled components?

**Ans:** Controlled components have their value controlled by React state, while uncontrolled components have their value controlled by the DOM. The key difference is where the component's value is stored and managed.

**Definition:** Controlled components are form elements whose value is controlled by React state, while uncontrolled components are form elements whose value is controlled by the DOM itself.

**Key Differences:**

**1. Value Control:**
- **Controlled:** Value is controlled by React state
- **Uncontrolled:** Value is controlled by the DOM

**2. State Management:**
- **Controlled:** React state manages the value
- **Uncontrolled:** DOM manages the value

**3. Event Handling:**
- **Controlled:** onChange events update React state
- **Uncontrolled:** onChange events update DOM directly

**4. Data Flow:**
- **Controlled:** One-way data flow from state to component
- **Uncontrolled:** Direct DOM manipulation

**Controlled Components:**

**1. Basic Controlled Input:**
function ControlledInput() {
    const [value, setValue] = useState('');
    
    const handleChange = (e) => {
        setValue(e.target.value);
    };
    
    return (
        <input
            type="text"
            value={value}
            onChange={handleChange}
            placeholder="Enter text"
        />
    );
}


**Uncontrolled Components:**

**1. Basic Uncontrolled Input:**

function UncontrolledInput() {
    const inputRef = useRef(null);
    
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Input value:', inputRef.current.value);
    };
    
    return (
        <form onSubmit={handleSubmit}>
            <input
                ref={inputRef}
                type="text"
                placeholder="Enter text"
            />
            <button type="submit">Submit</button>
        </form>
    );
}
function UncontrolledForm() {
    const formRef = useRef(null);
    
    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(formRef.current);
        const data = Object.fromEntries(formData);
        console.log('Form data:', data);
    };
    
    return (
        <form ref={formRef} onSubmit={handleSubmit}>
            <input name="name" placeholder="Name" />
            <input name="email" placeholder="Email" />
            <textarea name="message" placeholder="Message" />
            <button type="submit">Submit</button>
        </form>
    );
}
```
----------------------------------------------------------------------------------

### Question 10: What is the virtual DOM and how does it work?

**Ans:** The virtual DOM is a JavaScript representation of the real DOM that React uses to optimize rendering performance. It's a lightweight copy of the actual DOM that allows React to make efficient updates.

**Definition:** The virtual DOM is an in-memory representation of the real DOM that React creates and maintains. It's used to determine the most efficient way to update the actual DOM.

**Key Concepts:**

**1. JavaScript Representation:**
- **Lightweight:** Much faster than real DOM operations
- **In-memory:** Stored in JavaScript memory
- **JavaScript Objects:** Plain JavaScript objects representing DOM nodes

**2. Reconciliation Process:**
- **Diffing:** Comparing virtual DOM trees
- **Batching:** Grouping multiple updates together
- **Minimal Changes:** Only updating what actually changed

**3. Performance Benefits:**
- **Faster Updates:** Virtual DOM operations are much faster
- **Efficient Rendering:** Only updates changed parts
- **Reduced Reflows:** Minimizes browser reflow and repaint

----------------------------------------------------------------------------------

### Question 11: What are React lifecycle methods and when are they called?

**Ans:** React lifecycle methods are special methods in class components that are automatically called at specific points during a component's lifecycle. They allow you to perform actions at different stages of a component's existence.

**Definition:** Lifecycle methods are hooks that React calls at specific times during a component's lifecycle, allowing you to perform side effects, manage state, and handle component mounting, updating, and unmounting.

**Lifecycle Phases:**

**1. Mounting Phase:**
- **Component Creation:** Component is being created and inserted into the DOM
- **Initial Render:** Component renders for the first time
- **DOM Insertion:** Component is added to the DOM

**2. Updating Phase:**
- **State Changes:** Component state or props change
- **Re-rendering:** Component re-renders with new data
- **DOM Updates:** DOM is updated with new content

**3. Unmounting Phase:**
- **Component Removal:** Component is removed from the DOM
- **Cleanup:** Cleanup operations are performed
- **Memory Management:** Resources are freed

----------------------------------------------------------------------------------


### Question 12: What are React Hooks and why were they introduced?

**Ans:** React Hooks are functions that let you use state and other React features in functional components. They were introduced to solve problems with class components and make React code more reusable and easier to understand.

**Definition:** Hooks are special functions that start with "use" and allow functional components to access React features like state, lifecycle methods, and context.




**Basic Hooks:**

**1. useState:**
```javascript
function Counter() {
    const [count, setCount] = useState(0);
    
    return (
        <div>
            <p>Count: {count}</p>
            <button onClick={() => setCount(count + 1)}>
                Increment
            </button>
        </div>
    );
}
----------------------------------------------------------------------------------
### Question 13: How does useEffect hook work and what does it replace?

**Ans:** useEffect is a React hook that lets you perform side effects in functional components. It replaces lifecycle methods like componentDidMount, componentDidUpdate, and componentWillUnmount from class components.

**Definition:** useEffect is a hook that runs after every render and allows you to perform side effects like data fetching, subscriptions, or manually changing the DOM.

----------------------------------------------------------------------------------
### Question 14: What's the difference between useEffect and componentDidMount?

**Ans:** useEffect is a React hook used in functional components, while componentDidMount is a lifecycle method used in class components. Both are used to perform side effects after a component mounts, but they work differently.

**Definition:** useEffect is a hook that runs after every render and can be configured to run only once, while componentDidMount is a lifecycle method that runs only once after a component is mounted to the DOM.

**Key Differences:**

**1. Component Type:**
- **useEffect:** Used in functional components
- **componentDidMount:** Used in class components

**2. Execution Timing:**
- **useEffect:** Runs after every render (unless configured otherwise)
- **componentDidMount:** Runs only once after mounting

**3. Configuration:**
- **useEffect:** Can be configured with dependency array
- **componentDidMount:** Always runs once after mount

**4. Cleanup:**
- **useEffect:** Can return a cleanup function
- **componentDidMount:** No built-in cleanup mechanism

**Basic Examples:**

**1. useEffect (Functional Component):**
```javascript
function Component() {
    const [data, setData] = useState(null);
    
    useEffect(() => {
        // This runs after every render
        console.log('useEffect ran');
        fetch('/api/data')
            .then(response => response.json())
            .then(data => setData(data));
    }); // No dependency array
    
    return <div>{data ? data.title : 'Loading...'}</div>;
}

**2. componentDidMount (Class Component):**

class Component extends React.Component {
    constructor(props) {
        super(props);
        this.state = { data: null };
    }
    
    componentDidMount() {
        // This runs only once after mounting
        console.log('componentDidMount ran');
        fetch('/api/data')
            .then(response => response.json())
            .then(data => this.setState({ data }));
    }
    
    render() {
        return <div>{this.state.data ? this.state.data.title : 'Loading...'}</div>;
    }
}
----------------------------------------------------------------------------------
### Question 15: What is React Context and when do you use it?

**Ans:** React Context is a way to share data between components without passing props down through every level of the component tree. It's useful for global data like themes, user authentication, or language preferences.

**Definition:** Context provides a way to pass data through the component tree without having to pass props down manually at every level. It's designed to share data that can be considered "global" for a tree of React components.

**How Context Works:**

**1. Create Context:**

import { createContext } from 'react';

const ThemeContext = createContext();

**2. Provide Context:**

function App() {
    const theme = 'dark';  
    return (
        <ThemeContext.Provider value={theme}>
            <Header />
            <Main />
            <Footer />
        </ThemeContext.Provider>
    );
}

**3. Consume Context:**
```javascript
function Header() {
    const theme = useContext(ThemeContext);
    
    return (
        <header style={{ background: theme === 'dark' ? '#333' : '#fff' }}>
            Header
        </header>
    );
}

**Basic Examples:**

**1. Theme Context:**
```javascript
import { createContext, useContext, useState } from 'react';

const ThemeContext = createContext();

function ThemeProvider({ children }) {
    const [theme, setTheme] = useState('light');
    
    const toggleTheme = () => {
        setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
    };
    
    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

function ThemedButton() {
    const { theme, toggleTheme } = useContext(ThemeContext);
    
    return (
        <button
            onClick={toggleTheme}
            style={{
                background: theme === 'dark' ? '#333' : '#fff',
                color: theme === 'dark' ? '#fff' : '#333'
            }}
        >
            Toggle Theme
        </button>
    );
}

function App() {
    return (
        <ThemeProvider>
            <ThemedButton />
        </ThemeProvider>
    );
}

----------------------------------------------------------------------------------
### Question 16: What is useReducer and when would you use it over useState?

**Ans:** useReducer is a React hook that provides an alternative to useState for managing complex state logic. It's similar to Redux and is useful when you have complex state updates or multiple related state values.

**Definition:** useReducer is a hook that accepts a reducer function and an initial state, returning the current state and a dispatch function to update the state.



**Basic Examples:**

**1. Simple Counter with useReducer:**

import { useReducer } from 'react';

function counterReducer(state, action) {
    switch (action.type) {
        case 'INCREMENT':
            return { count: state.count + 1 };
        case 'DECREMENT':
            return { count: state.count - 1 };
        case 'RESET':
            return { count: 0 };
        case 'SET_COUNT':
            return { count: action.payload };
        default:
            return state;
    }
}

function Counter() {
    const [state, dispatch] = useReducer(counterReducer, { count: 0 });
    
    return (
        <div>
            <p>Count: {state.count}</p>
            <button onClick={() => dispatch({ type: 'INCREMENT' })}>
                Increment
            </button>
            <button onClick={() => dispatch({ type: 'DECREMENT' })}>
                Decrement
            </button>
            <button onClick={() => dispatch({ type: 'RESET' })}>
                Reset
            </button>
            <button onClick={() => dispatch({ type: 'SET_COUNT', payload: 10 })}>
                Set to 10
            </button>
        </div>
    );
}

----------------------------------------------------------------------------------
### Question 17: What are refs in React and how do you use them?

**Ans:** Refs in React are a way to access DOM elements or React component instances directly. They provide a way to interact with the DOM without using state or props, and they don't trigger re-renders when their value changes.

**Definition:** Refs are objects that hold a mutable value that persists for the full lifetime of the component. They allow you to access DOM elements or component instances directly.

**Key Characteristics:**

**1. Direct DOM Access:**
- **Bypass React:** Access DOM elements directly
- **No Re-renders:** Changes don't trigger component re-renders
- **Mutable:** Can be modified without causing updates

**2. Use Cases:**
- **Focus Management:** Focus input elements
- **Text Selection:** Select text in inputs
- **Media Playback:** Control video/audio elements
- **Animation Libraries:** Integrate with third-party libraries
- **Measurements:** Get element dimensions


**Basic Examples:**

**1. useRef Hook:**

import { useRef } from 'react';

function InputFocus() {
    const inputRef = useRef(null);
    
    const handleClick = () => {
        inputRef.current.focus();
    };
    
    return (
        <div>
            <input ref={inputRef} type="text" placeholder="Focus me" />
            <button onClick={handleClick}>Focus Input</button>
        </div>
    );
}
```


**Practical Use Cases:**

**2. Text Selection:**
```javascript
function TextSelector() {
    const textRef = useRef(null);
    
    const selectAll = () => {
        textRef.current.select();
    };
    
    const selectRange = () => {
        textRef.current.setSelectionRange(0, 5);
    };
    
    return (
        <div>
            <input
                ref={textRef}
                type="text"
                defaultValue="Hello World"
            />
            <button onClick={selectAll}>Select All</button>
            <button onClick={selectRange}>Select First 5</button>
        </div>
    );
}

----------------------------------------------------------------------------------
### Question 18: What is React.memo() and when should you use it?

**Ans:** React.memo() is a higher-order component that memoizes the result of a component and only re-renders when its props change. It's used for performance optimization to prevent unnecessary re-renders of functional components.

**Definition:** React.memo() is a function that wraps a component and returns a memoized version that only re-renders when its props have changed, similar to React.PureComponent for class components.

**How React.memo Works:**

**1. Basic Syntax:**
```javascript
const MemoizedComponent = React.memo(Component);
```

**2. Shallow Comparison:**
- **Props Comparison:** Compares props using shallow equality
- **Re-render Only When:** Props actually change
- **Skip Re-render:** When props are the same

**3. Custom Comparison:**
```javascript
const MemoizedComponent = React.memo(Component, (prevProps, nextProps) => {
    // Return true if props are equal (don't re-render)
    // Return false if props are different (re-render)
    return prevProps.name === nextProps.name;
});

----------------------------------------------------------------------------------
### Question 19: What are Higher-Order Components (HOC)?

**Ans:** Higher-Order Components (HOCs) are functions that take a component and return a new component with additional functionality. They are a pattern for reusing component logic and are commonly used for cross-cutting concerns like authentication, logging, and data fetching.

**Definition:** A Higher-Order Component is a function that takes a component as an argument and returns a new component with enhanced functionality. It's a way to share logic between components without duplicating code.

**Key Characteristics:**

**1. Function that Returns Component:**
- **Takes Component:** Accepts a component as argument
- **Returns Component:** Returns a new enhanced component
- **Enhances Functionality:** Adds new features or behavior

**2. Code Reuse:**
- **Share Logic:** Common logic across multiple components
- **Cross-cutting Concerns:** Authentication, logging, data fetching
- **Composition:** Combine multiple HOCs

**3. Props Forwarding:**
- **Pass Through:** Forward props to wrapped component
- **Enhance Props:** Add new props to wrapped component
- **Filter Props:** Remove or modify props

**Basic Examples:**

**1. Simple HOC:**
function withLoading(WrappedComponent) {
    return function LoadingComponent(props) {
        if (props.loading) {
            return <div>Loading...</div>;
        }
        return <WrappedComponent {...props} />;
    };
}

// Usage
const UserProfile = ({ user }) => <div>User: {user.name}</div>;
const UserProfileWithLoading = withLoading(UserProfile);

function App() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    
    useEffect(() => {
        fetchUser().then(user => {
            setUser(user);
            setLoading(false);
        });
    }, []);
    
    return <UserProfileWithLoading user={user} loading={loading} />;
}


----------------------------------------------------------------------------------

### Question 20: What is lazy loading in React and how do you implement it?

**Ans:** Lazy loading in React is a technique to load components only when they are needed, rather than loading all components at once. It improves performance by reducing the initial bundle size and loading components on demand.

**Definition:** Lazy loading is a performance optimization technique that defers loading of non-critical components until they are actually needed, reducing the initial bundle size and improving page load times.

**How Lazy Loading Works:**

**1. Dynamic Imports:**
- **Code Splitting:** Split code into smaller chunks
- **On-demand Loading:** Load components when needed
- **Bundle Optimization:** Reduce initial bundle size

**2. React.lazy():**
- **Component Loading:** Load components dynamically
- **Promise-based:** Returns a promise that resolves to a component
- **Suspense:** Requires Suspense boundary for error handling

**3. Suspense:**
- **Loading State:** Shows fallback while component loads
- **Error Handling:** Handles loading errors gracefully
- **User Experience:** Provides smooth loading experience

**Basic Examples:**

**1. Simple Lazy Loading:**
import React, { Suspense, lazy } from 'react';

// Lazy load component
const LazyComponent = lazy(() => import('./LazyComponent'));

function App() {
    return (
        <div>
            <h1>My App</h1>
            <Suspense fallback={<div>Loading...</div>}>
                <LazyComponent />
            </Suspense>
        </div>
    );
}

----------------------------------------------------------------------------------
Question 21: What are custom hooks and how do you create them?
Ans: Custom hooks are reusable functions that encapsulate stateful logic using React hooks. They start with "use", can call other hooks, and let you share logic across components without JSX.
When to use: You repeat the same useState/useEffect/useMemo logic in multiple components.
Rules: Name must start with use; call hooks only at top level; no conditional calls.

##Example (fetch):
import { useEffect, useState } from 'react';

export function useFetch(url, options) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setError(null);

    fetch(url, options)
      .then(r => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then(json => alive && setData(json))
      .catch(err => alive && setError(err))
      .finally(() => alive && setLoading(false));

    return () => { alive = false; };
  }, [url, options]);

  return { data, loading, error };
}

----------------------------------------------------------------------------------
### Question 22: What is useCallback and when should you use it?

**Ans:** `useCallback` memoizes a function so its reference stays the same across renders unless its dependencies change. It prevents unnecessary re-renders in `React.memo` children and avoids recreating handlers passed as props.

- **Use when:**
  - Passing callbacks to memoized children (`React.memo`)
  - The function creation or child re-render cost matters
  - You need a stable function reference for dependencies

- **Avoid when:**
  - The child isn’t memoized or the function isn’t passed down
  - Dependencies change every render (no benefit)
  - Premature optimization (measure first)

**Example:**

import { useState, useCallback, memo } from 'react';

const Item = memo(function Item({ id, onSelect }) {
  console.log('Item render', id);
  return <button onClick={() => onSelect(id)}>Select {id}</button>;
});

export default function List() {
  const [selected, setSelected] = useState(null);

  const handleSelect = useCallback((id) => {
    setSelected(id); // use functional update if needed to reduce deps
  }, []); // or [setSelected] (stable)

  return (
    <div>
      <Item id={1} onSelect={handleSelect} />
      <Item id={2} onSelect={handleSelect} />
      <div>Selected: {selected}</div>
    </div>
  );
}


**Notes:**
- Always include all used variables in the dependency array.
- Pair with `React.memo`/`useMemo` for real gains.
- Prefer functional updates (`setX(prev => ...)`) to keep deps small when you need latest state.




----------------------------------------------------------------------------------
### Question 23: What is useMemo and how does it differ from useCallback?

**Ans:** `useMemo` memoizes a computed value; `useCallback` memoizes a function reference. Use `useMemo` when an expensive calculation’s result should be cached; use `useCallback` when you need a stable callback identity (e.g., for `React.memo` children).

- **useMemo:** Caches the return value of a computation
  - Signature: `const memoizedValue = useMemo(() => compute(a, b), [a, b])`
  - Use for: expensive calculations, derived data, referentially stable objects/arrays

- **useCallback:** Caches the function itself (its reference)
  - Signature: `const memoizedFn = useCallback((args) => { ... }, [deps])`
  - Use for: stable handler props to memoized children, effect deps needing stable fn

**Example:**
```javascript
import { useMemo, useCallback, useState, memo } from 'react';

const List = memo(function List({ items, onPick }) {
  console.log('List render');
  return items.map(i => <button key={i} onClick={() => onPick(i)}>{i}</button>);
});

export default function Example({ data }) {
  const [selected, setSelected] = useState(null);

  // useMemo: compute once per data change
  const sorted = useMemo(() => {
    return [...data].sort((a, b) => a - b); // expensive
  }, [data]);

  // useCallback: stable function reference
  const handlePick = useCallback((val) => {
    setSelected(val); // use functional set if needed
  }, []); // or [setSelected] (stable)

  return (
    <div>
      <List items={sorted} onPick={handlePick} />
      <div>Selected: {selected}</div>
    </div>
  );
}
```

**Rules and tips:**
- Include all dependencies in arrays.
- Measure before optimizing; avoid memoizing things that change every render.
- `useMemo(fn, deps)` ≈ `useCallback(fn, deps)` + immediate `fn()` call (returns value, not function).

----------------------------------------------------------------------------------
### Question 25: How do you handle cleanup in useEffect?

**Ans:** In React, any side effect you start inside `useEffect` should be “undone” when the effect is about to re-run or when the component is removed. You do this by returning a function from your effect. React calls this returned function (the “cleanup”) before running the effect again with new dependencies, and also when the component unmounts. This prevents duplicated subscriptions, dangling timers, memory leaks, and updates to unmounted components.

Think of it as setting something up when the effect runs, and tearing it down in the returned function. If your effect depends on values in its dependency array, React will first run the cleanup for the old values, then run the effect again for the new ones. If the dependency array is empty (`[]`), the effect runs once after mount and the cleanup runs only on unmount. If you omit the array, React runs the effect after every render and runs the cleanup after every render as well (which is rarely what you want).

For example, if you start a timer or attach an event listener inside `useEffect`, return a function that clears the timer or removes the listener. Similarly, for async tasks like `fetch`, use an `AbortController` and abort in the cleanup to avoid setting state after unmount.

Example (timer + event listener + fetch cancellation in one place for illustration):
```javascript
useEffect(() => {
  const id = setInterval(() => {
    // do something periodically
  }, 1000);

  const onResize = () => {/* handle resize */};
  window.addEventListener('resize', onResize);

  const ac = new AbortController();
  fetch('/api/data', { signal: ac.signal })
    .then(r => r.json())
    .then(/* set state */)
    .catch(err => { if (err.name !== 'AbortError') {/* handle error */} });

  return () => {
    clearInterval(id);
    window.removeEventListener('resize', onResize);
    ac.abort();
  };
}, [/* dependencies that, if changed, should tear down and re-set the effect */]);
```


----------------------------------------------------------------------------------
### Question 26: What is React.StrictMode and why should you use it?

**Ans:** `React.StrictMode` is a development-only wrapper that helps you find potential problems in your React code early. It doesn’t render anything visible and has no effect in production builds. When enabled, it intentionally runs some functions twice (like component render and certain lifecycle/effect setups/cleanups) to surface unsafe patterns, highlights deprecated APIs, warns about side-effectful code in render/effect setup, and checks for legacy string refs and other antipatterns. You should use it to catch issues before they reach production and to keep your codebase aligned with current and future React best practices.

Example:
```jsx
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

Notes:
- Warnings appear only in development.
- The double-invocation you might see is deliberate and helps reveal unintended side effects; it doesn’t happen in production.

----------------------------------------------------------------------------------
### Question 27: How do you handle error boundaries in React?

**Ans:** Error boundaries are React components that catch JavaScript errors anywhere in their child tree during rendering, in lifecycle methods, and in constructors, and render a fallback UI instead of crashing the whole app. Implement them with a class component using `static getDerivedStateFromError` and `componentDidCatch`.

Example (ErrorBoundary component and usage):
```jsx
import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }; // update state to show fallback
  }

  componentDidCatch(error, errorInfo) {
    // log to service if needed
    // logErrorToService(error, errorInfo);
    console.error('Caught by ErrorBoundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? <h2>Something went wrong.</h2>;
    }
    return this.props.children;
  }
}

// Usage
function App() {
  return (
    <ErrorBoundary fallback={<div>Oops! Failed to load this section.</div>}>
      <ProblematicComponent />
    </ErrorBoundary>
  );
}
```

Key notes:
- Error boundaries catch errors in render, lifecycle, and constructors of children.
- They do not catch errors in event handlers, async callbacks, server-side rendering, or errors thrown inside the error boundary itself. Handle event-handler errors with try/catch.
- There’s no hook equivalent; use a class component or a library like `react-error-boundary` for a hooks-friendly API.




----------------------------------------------------------------------------------





----------------------------------------------------------------------------------
