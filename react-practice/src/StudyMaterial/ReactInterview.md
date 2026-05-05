# UI Developer Interview Questions - Complete Guide

######################## REACT JS

##Que1:-  What is React?

##Ans;- 
**React** is a popular JavaScript library for building user interfaces, particularly web applications. It was created by Facebook (now Meta) and is maintained by Facebook and the community. React is not a framework but a library that focuses specifically on the view layer of applications.

#### Key Characteristics of React:

1. **Component-Based Architecture**: React applications are built using reusable components
2. **Virtual DOM**: React uses a virtual representation of the DOM for efficient updates
3. **Declarative**: You describe what the UI should look like, and React handles the updates
4. **Unidirectional Data Flow**: Data flows down from parent to child components
5. **JSX**: JavaScript XML syntax that allows you to write HTML-like code in JavaScript

---

##Que2:- What are the features of React?

##Ans:- 
React has several key features that make it a popular choice for building user interfaces:

1. **Component-Based Architecture**: React applications are built using reusable components that can be composed together to create complex UIs.

2. **Virtual DOM**: React uses a virtual representation of the DOM, which improves performance by minimizing direct DOM manipulation and only updating the parts that have changed.

3. **JSX (JavaScript XML)**: A syntax extension that allows you to write HTML-like code in JavaScript, making the code more readable and easier to write.

4. **Unidirectional Data Flow**: Data flows in one direction from parent to child components, making the application more predictable and easier to debug.

5. **Declarative**: You describe what the UI should look like, and React handles the updates efficiently.

6. **React Hooks**: Functions that allow you to use state and other React features in functional components (introduced in React 16.8).

7. **Server-Side Rendering (SSR)**: React can render components on the server, improving initial page load performance and SEO.

8. **Rich Ecosystem**: Large community support with extensive third-party libraries and tools.

9. **Cross-Platform**: Can be used for web development, mobile apps (React Native), and desktop applications.

10. **One-Way Data Binding**: Makes data flow predictable and easier to understand compared to two-way data binding.

11. **Performance Optimization**: Built-in features like React.memo, useMemo, and useCallback help optimize performance.

12. **Developer Tools**: Excellent browser extensions and debugging tools for development.


##Que3:- What is component lifecycle of React Functional component?

##Ans:- 
The React component lifecycle refers to the different phases a React functional component goes through from creation to destruction. There are three main phases:

### 1. **Mounting Phase** (Component is being created and inserted into the DOM)
- Component function is called
- `useState` hooks initialize state
- `useEffect` with empty dependency array `[]` runs (equivalent to componentDidMount)

### 2. **Updating Phase** (Component is being re-rendered due to state or props changes)
- Component function is called again
- `useEffect` with dependencies runs when dependencies change (equivalent to componentDidUpdate)

### 3. **Unmounting Phase** (Component is being removed from DOM)
- `useEffect` cleanup function runs (equivalent to componentWillUnmount)

---

##Que4:- What is state in Reactjs?

##Ans:- 
State in React is a built-in object that stores component-specific data that can change over time. When state changes, the component re-renders to reflect the new data.


**Key Characteristics of State:**
1. **Mutable**: State can be changed using setState (class components) or useState (functional components)
2. **Private**: State is local to the component and cannot be accessed by other components (If we "send state through props," we’re not actually sharing the same local state instance. Instead, we’re lifting the state up to a parent, and then distributing it downward via props. That’s why it looks like children can access it, but in reality, the state belongs to the parent.)
3. **Triggers Re-render**: When state changes, React automatically re-renders the component
4. **Asynchronous**: State updates are asynchronous and may be batched for performance

---

##Que5:- What are props?

##Ans:- 
Props (short for "properties") are read-only data that are passed from parent components to child components in React. They allow components to be reusable and configurable by accepting different data.

**Key Characteristics of Props:**
1. **Read-Only**: Props cannot be modified by the child component
2. **Immutable**: Props are immutable - they cannot be changed after being passed
3. **Data Flow**: Props flow down from parent to child components (unidirectional)
4. **Reusability**: Props make components reusable with different data
5. **Configuration**: Props allow components to be configured with different values

**How Props Work:**
- Parent component passes data to child component as attributes
- Child component receives props as function parameters or this.props
- Props can be any JavaScript value (strings, numbers, objects, functions, etc.)

---

##Que6:- What are fragments in react?

##Ans:- 
React Fragments are a way to group multiple elements without adding an extra DOM node. They allow you to return multiple elements from a component without wrapping them in a parent div.

**Why Use Fragments?**
- **Avoid unnecessary DOM nodes**: Prevents adding extra divs to the DOM
- **Cleaner HTML structure**: Results in cleaner, more semantic HTML
- **Better performance**: Slightly better performance by avoiding extra DOM elements
- **CSS styling**: Avoids issues with CSS that might be affected by extra wrapper divs 

**When to Use Fragments:**
- When returning multiple elements from a component
- When you don't need a wrapper div for styling
- In lists where you need to group items without extra DOM nodes
- When building reusable components that return multiple elements

**Important Notes:**
- Fragments don't accept props except `key` (only in React.Fragment)
- Use `<>...</>` for simple cases
- Use `<React.Fragment>` when you need keys
- Fragments are invisible in the DOM - they don't create any HTML elements
**Example - With Fragments (Good):**
```jsx
function App() {
  return (
    <>
      <h1>Welcome</h1>
      <p>This is a paragraph</p>
      <button>Click me</button>
    </>
  );
}

---

##Que7:- What are synthetic events in react?

##Ans:- 
Synthetic Events in React are wrapper objects around native browser events that provide a consistent API across different browsers. They normalize the differences between browser implementations and provide a unified interface for handling events.

**How Synthetic Events Work:**
- React wraps native browser events in SyntheticEvent objects
- Events are handled through React's event delegation system
- All events bubble up to the document level and are handled by React
- React then calls the appropriate event handlers

**Example - Basic Event Handling:**
```jsx
function Button() {
  const handleClick = (event) => {
    console.log('Event type:', event.type); // 'click'
    console.log('Target:', event.target);   // The button element
    console.log('Current target:', event.currentTarget); // The button element
    event.preventDefault(); // Prevent default behavior
    event.stopPropagation(); // Stop event bubbling
  };

  return (
    <button onClick={handleClick}>
      Click me
    </button>
  );
}
```

**Common Synthetic Event Properties:**
```jsx
function EventInfo({ event }) {
  return (
    <div>
      <p>Type: {event.type}</p>
      <p>Target: {event.target.tagName}</p>
      <p>Current Target: {event.currentTarget.tagName}</p>
      <p>Time Stamp: {event.timeStamp}</p>
      <p>Bubbles: {event.bubbles.toString()}</p>
      <p>Cancelable: {event.cancelable.toString()}</p>
      <p>Default Prevented: {event.defaultPrevented.toString()}</p>
    </div>
  );
}

---

##Que8:- What are Pure components in React?

##Ans:- 
**When to Use Pure Components:**
- When component receives the same props frequently
- When parent component re-renders often but child props don't change
- For performance optimization in large applications
- When dealing with expensive render operations

**Important Notes:**
- Pure components only do shallow comparison
- Don't use Pure components if props/state contain complex objects that change reference but not content
- Use React.memo for functional components instead of Pure components
- Pure components can actually hurt performance if used incorrectly

---

##Que9:- What are the differences between controlled and uncontrolled components?

##Ans:- 
Controlled and Uncontrolled components are two different approaches to handling form inputs and user interactions in React.

**Controlled Components:**
- Form elements whose value is controlled by React state
- The component's value is always in sync with the state
- Changes are handled through event handlers
- React is the single source of truth

**Uncontrolled Components:**
- Form elements that maintain their own internal state
- Values are accessed using refs
- More similar to traditional HTML form elements
- DOM is the single source of truth

**Example - Controlled Component:**
```jsx
import React, { useState } from 'react';

function ControlledForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form data:', { name, email, age });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Name"
      />
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
      />
      <input
        type="number"
        value={age}
        onChange={(e) => setAge(e.target.value)}
        placeholder="Age"
      />
      <button type="submit">Submit</button>
    </form>
  );
}
```

**Example - Uncontrolled Component:**
```jsx
import React, { useRef } from 'react';

function UncontrolledForm() {
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const ageRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = {
      name: nameRef.current.value,
      email: emailRef.current.value,
      age: ageRef.current.value
    };
    console.log('Form data:', formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        ref={nameRef}
        placeholder="Name"
      />
      <input
        type="email"
        ref={emailRef}
        placeholder="Email"
      />
      <input
        type="number"
        ref={ageRef}
        placeholder="Age"
      />
      <button type="submit">Submit</button>
    </form>
  );
}

---

##Que10:- What are Ref's in React?

##Ans:- 
Refs in React provide a way to access DOM elements or React component instances directly. They allow you to interact with the DOM without using state or props, which is useful for certain scenarios like focusing inputs, measuring elements, or integrating with third-party libraries.

**Key Characteristics of Refs:**
1. **Direct DOM access**: Access DOM elements without going through React's virtual DOM
2. **Mutable objects**: Refs are mutable and don't trigger re-renders when changed
3. **Persistent values**: Refs persist between renders
4. **Imperative operations**: Used for imperative operations like focus, scroll, or measurements
5. **Escape hatch**: Provides an escape hatch from React's declarative paradigm

**Types of Refs:**
1. **useRef Hook**: Most common way to create refs in functional components
2. **Callback Refs**: Function-based refs that receive the DOM element as an argument
3. **Forwarding Refs**: Passing refs through components to child elements

**Example - Basic useRef:**
```jsx
import React, { useRef, useEffect } from 'react';

function FocusInput() {
  const inputRef = useRef(null);

  useEffect(() => {
    // Focus the input when component mounts
    inputRef.current.focus();
  }, []);

  const handleClick = () => {
    // Focus input when button is clicked
    inputRef.current.focus();
  };

  return (
    <div>
      <input ref={inputRef} type="text" placeholder="This will be focused" />
      <button onClick={handleClick}>Focus Input</button>
    </div>
  );
}


##Que11:- What is useMemo?

##Ans:- 
useMemo is a React hook that memoizes the result of a computation and only recalculates it when one of its dependencies changes. It's used for performance optimization by preventing expensive calculations from running on every render.

**Key Characteristics of useMemo:**
1. **Memoization**: Caches the result of expensive calculations
2. **Dependency-based**: Only recalculates when dependencies change
3. **Performance optimization**: Prevents unnecessary computations
4. **Returns memoized value**: Returns the cached result if dependencies haven't changed
5. **Similar to useCallback**: But for values instead of functions

**Syntax:**
```jsx
const memoizedValue = useMemo(() => {
  return expensiveCalculation(a, b);
}, [a, b]); // Dependencies array
```

**Example - Expensive Calculation:**
```jsx
import React, { useState, useMemo } from 'react';

function ExpensiveComponent() {
  const [count, setCount] = useState(0);
  const [items, setItems] = useState([]);

  // Expensive calculation that we want to memoize
  const expensiveValue = useMemo(() => {
    console.log('Calculating expensive value...');
    return items.reduce((sum, item) => sum + item.value, 0);
  }, [items]); // Only recalculate when items change

  const addItem = () => {
    setItems(prev => [...prev, { value: Math.random() * 100 }]);
  };

  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Increment Count</button>
      
      <h2>Expensive Value: {expensiveValue}</h2>
      <button onClick={addItem}>Add Item</button>
      
      <p>Items: {items.length}</p>
    </div>
  );
}

---

##Que12:- What is useCallback?

##Ans:- 
useCallback is a React hook that returns a memoized version of a callback function that only changes if one of its dependencies has changed. It's used for performance optimization by preventing unnecessary re-creation of functions on every render.

**Key Characteristics of useCallback:**
1. **Function memoization**: Caches the function reference
2. **Dependency-based**: Only recreates the function when dependencies change
3. **Performance optimization**: Prevents unnecessary re-renders of child components
4. **Stable reference**: Returns the same function reference if dependencies haven't changed
5. **Similar to useMemo**: But for functions instead of values

**Syntax:**
```jsx
const memoizedCallback = useCallback(() => {
  doSomething(a, b);
}, [a, b]); // Dependencies array
```

**Example - Basic useCallback:**
```jsx
import React, { useState, useCallback } from 'react';

function ParentComponent() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');

  // Memoized callback function
  const handleClick = useCallback(() => {
    console.log('Button clicked!');
    setCount(prev => prev + 1);
  }, []); // No dependencies, function never changes

  const handleNameChange = useCallback((newName) => {
    setName(newName);
  }, []); // No dependencies

  return (
    <div>
      <h2>Count: {count}</h2>
      <h2>Name: {name}</h2>
      
      <button onClick={handleClick}>Increment</button>
      <input 
        type="text" 
        value={name}
        onChange={(e) => handleNameChange(e.target.value)}
        placeholder="Enter name"
      />
    </div>
  );
}
```

---

##Que13:- What are custom hooks?

##Ans:- 
Custom hooks are JavaScript functions that start with "use" and can call other React hooks. They allow you to extract component logic into reusable functions, making your code more modular, testable, and easier to maintain.

**Key Characteristics of Custom Hooks:**
1. **Reusable logic**: Extract and share stateful logic between components
2. **Must start with "use"**: Follow the naming convention for hooks
3. **Can call other hooks**: Use useState, useEffect, and other hooks inside
4. **Return values**: Can return any value (state, functions, objects, etc.)
5. **Isolation**: Each call to a custom hook has isolated state

**Rules for Custom Hooks:**
- Must start with "use" prefix
- Can only be called from React function components or other custom hooks
- Should follow the same rules as built-in hooks
- Can return any value (state, functions, objects, etc.)


**Example - Custom Hook for API Calls:**
```jsx
import { useState, useEffect } from 'react';

// Custom hook for fetching data
function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(url);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [url]);

  return { data, loading, error };
}

---

##Que14:- What is useReducer hook?

##Ans:- 
useReducer is a React hook that is an alternative to useState for managing complex state logic. It follows the reducer pattern, similar to Redux, where state updates are handled through actions and reducers.

**Key Characteristics of useReducer:**
1. **Predictable state updates**: State changes through actions and reducers
2. **Complex state logic**: Better for managing complex state objects
3. **Multiple state updates**: Can handle multiple state changes in one action
4. **Similar to Redux**: Follows the same pattern as Redux reducers
5. **Performance**: Can be more efficient for complex state updates

**Syntax:**
```jsx
const [state, dispatch] = useReducer(reducer, initialState);
```

**Example - Basic useReducer:**
```jsx
import React, { useReducer } from 'react';

// Reducer function
function counterReducer(state, action) {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 };
    case 'decrement':
      return { count: state.count - 1 };
    case 'reset':
      return { count: 0 };
    case 'set':
      return { count: action.payload };
    default:
      throw new Error(`Unhandled action type: ${action.type}`);
  }
}

function Counter() {
  const [state, dispatch] = useReducer(counterReducer, { count: 0 });

  return (
    <div>
      <h2>Count: {state.count}</h2>
      <button onClick={() => dispatch({ type: 'increment' })}>+</button>
      <button onClick={() => dispatch({ type: 'decrement' })}>-</button>
      <button onClick={() => dispatch({ type: 'reset' })}>Reset</button>
      <button onClick={() => dispatch({ type: 'set', payload: 10 })}>
        Set to 10
      </button>
    </div>
  );
}

##Que15:- When to use useState and useReducer?

##Ans:- 
The choice between useState and useReducer depends on the complexity of your state and how you want to manage state updates.

**When to Use useState:**
- **Simple state**: Single values or simple objects
- **Independent state**: State that doesn't depend on other state
- **Direct updates**: When you can directly set the new state value
- **Local component state**: State that's only used within one component

**When to Use useReducer:**
- **Complex state**: Objects with multiple properties
- **Related state**: When multiple state values are related and should be updated together
- **Complex state logic**: When state updates depend on previous state
- **Predictable updates**: When you want to centralize state update logic
- **Multiple actions**: When you have many different ways to update state

---

##Que16:- Which lifecycle hooks in class component are replaced with useEffect in functional components?

##Ans:- 
useEffect in functional components replaces three main lifecycle methods from class components:

1. **componentDidMount** - useEffect with empty dependency array `[]`
2. **componentDidUpdate** - useEffect with dependencies in the dependency array
3. **componentWillUnmount** - useEffect cleanup function (return statement)

**Example:**
```jsx
import React, { useState, useEffect } from 'react';

function LifecycleExample() {
  const [count, setCount] = useState(0);

  // componentDidMount equivalent
  useEffect(() => {
    console.log('Component mounted');
    // Initial setup code here
  }, []); // Empty dependency array

  // componentDidUpdate equivalent
  useEffect(() => {
    console.log('Count updated:', count);
    // Code that runs when count changes
  }, [count]); // Dependency array with count

  // componentWillUnmount equivalent
  useEffect(() => {
    return () => {
      console.log('Component will unmount');
      // Cleanup code here
    };
  }, []); // Cleanup function

  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}
```

---

##Que17:- What are the different hooks you have used?

##Ans:- 
The main React hooks I've covered are:

1. **useState** - For managing local component state
2. **useEffect** - For side effects and lifecycle management
3. **useRef** - For accessing DOM elements and storing mutable values
4. **useMemo** - For memoizing expensive calculations
5. **useCallback** - For memoizing functions to prevent re-renders
6. **useReducer** - For complex state management with reducers
7. **Custom Hooks** - For extracting and reusing component logic

---

##Que18:- What is meant by forward ref?

##Ans:- 
Forward ref is a technique in React that allows a parent component to pass a ref through a child component to access a DOM element or component instance. It's used when you need to access the underlying DOM element of a custom component.

**Key Points:**
- Allows refs to be passed through components
- Used with `React.forwardRef()` function
- Child component receives ref as second parameter
- Enables direct DOM access from parent components

**Example:**
```jsx
import React, { forwardRef, useRef } from 'react';

// Child component that forwards ref to input
const CustomInput = forwardRef((props, ref) => {
  return (
    <input
      ref={ref}
      {...props}
      style={{
        padding: '10px',
        border: '2px solid #ccc',
        borderRadius: '4px'
      }}
    />
  );
});

// Parent component using the forwarded ref
function ParentComponent() {
  const inputRef = useRef(null);

  const handleFocus = () => {
    inputRef.current.focus();
  };

  return (
    <div>
      <CustomInput ref={inputRef} placeholder="Custom styled input" />
      <button onClick={handleFocus}>Focus Input</button>
    </div>
  );
}
```


##Que19:- What are Error boundaries?

##Ans:- 
Error boundaries are React components that catch JavaScript errors anywhere in their child component tree, log those errors, and display a fallback UI instead of the component tree that crashed. They help prevent the entire app from breaking due to errors in a single component.

**Key Points:**
- Catch errors in child components during rendering
- Display fallback UI when errors occur
- Only catch errors in the render method, lifecycle methods, and constructors
- Cannot catch errors in event handlers, async code, or during server-side rendering

**Example:**
```jsx
import React, { useState, useEffect } from 'react';

// Custom hook for error handling
function useErrorHandler() {
  const [error, setError] = useState(null);

  const resetError = () => setError(null);

  const handleError = (error) => {
    setError(error);
    console.error('Error caught:', error);
  };

  return { error, handleError, resetError };
}

// Error boundary component using functional approach
function ErrorBoundary({ children }) {
  const { error, handleError, resetError } = useErrorHandler();

  useEffect(() => {
    const handleGlobalError = (event) => {
      handleError(event.error);
    };

    window.addEventListener('error', handleGlobalError);
    return () => window.removeEventListener('error', handleGlobalError);
  }, [handleError]);

  if (error) {
    return (
      <div style={{ padding: '20px', border: '1px solid red' }}>
        <h2>Something went wrong!</h2>
        <p>An error occurred: {error.message}</p>
        <button onClick={resetError}>Try Again</button>
      </div>
    );
  }

  return children;
}

// Wrap whole app with error boundary
function App() {
  return (
    <ErrorBoundary>
      <div>
        <h1>My App</h1>
        <ProblematicComponent />
        <OtherComponents />
      </div>
    </ErrorBoundary>
  );
}
```

---

##Que20:- What are Higher order components in react?

##Ans:- 
Higher Order Components (HOCs) are functions that take a component and return a new component with additional functionality. They are a pattern for reusing component logic by wrapping components with extra features or behaviors.

**Key Points:**
- Functions that take a component and return a new component
- Used for code reuse and cross-cutting concerns
- Don't modify the original component, but compose it
- Common pattern for adding authentication, logging, or data fetching

**Example:**
```jsx
import React, { useState, useEffect } from 'react';

// HOC for adding loading functionality
function withLoading(WrappedComponent) {
  return function WithLoadingComponent(props) {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
      // Simulate loading
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 2000);

      return () => clearTimeout(timer);
    }, []);

    if (isLoading) {
      return <div>Loading...</div>;
    }

    return <WrappedComponent {...props} />;
  };
}

// Original component
function UserProfile({ name, email }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>{email}</p>
    </div>
  );
}

// Enhanced component with HOC
const UserProfileWithLoading = withLoading(UserProfile);

// Usage
function App() {
  return (
    <UserProfileWithLoading 
      name="John Doe" 
      email="john@example.com" 
    />
  );
}
```

---

##Que21:- What is Lazy loading in React?

##Ans:- 
Lazy loading in React is a technique that allows you to load components only when they are needed, rather than loading all components upfront. This helps improve the initial bundle size and application performance by splitting code into smaller chunks.

**Key Points:**
- Loads components only when required
- Reduces initial bundle size
- Improves application performance
- Uses `React.lazy()` function
- Must be used with `Suspense` component

**Example:**
```jsx
import React, { Suspense, useState } from 'react';

// Lazy load the heavy component
const HeavyComponent = React.lazy(() => import('./HeavyComponent'));

function App() {
  const [showHeavy, setShowHeavy] = useState(false);

  return (
    <div>
      <h1>My App</h1>
      <button onClick={() => setShowHeavy(true)}>
        Load Heavy Component
      </button>
      
      {showHeavy && (
        <Suspense fallback={<div>Loading...</div>}>
          <HeavyComponent />
        </Suspense>
      )}
    </div>
  );
}
```

---

##Que22:- What is suspense in React?

##Ans:- 
Suspense is a React component that lets you specify a fallback UI while waiting for some condition to be met. It's primarily used with lazy loading, data fetching, and other asynchronous operations to provide a better user experience.

**Key Points:**
- Shows fallback UI while waiting for async operations
- Works with lazy loading, data fetching, and code splitting
- Improves user experience with loading states
- Can be nested for different loading states

**Example:**
```jsx
import React, { Suspense, useState } from 'react';

const LazyComponent = React.lazy(() => import('./LazyComponent'));

function App() {
  const [showComponent, setShowComponent] = useState(false);

  return (
    <div>
      <button onClick={() => setShowComponent(true)}>
        Load Component
      </button>
      
      <Suspense fallback={
        <div style={{ padding: '20px' }}>
          <h3>Loading component...</h3>
          <div>Please wait while we load the component</div>
        </div>
      }>
        {showComponent && <LazyComponent />}
      </Suspense>
    </div>
  );
}
```

---

##Que23:- What is context in react?

##Ans:- 
Context in React is a way to pass data through the component tree without having to pass props down manually at every level. It provides a way to share values like themes, user authentication, or language preferences across components without prop drilling.

**Key Points:**
- Avoids prop drilling by sharing data across component tree
- Creates a global state accessible to all child components
- Uses `createContext()`, `Provider`, and `useContext()` hook
- Useful for themes, authentication, language settings

**Example:**
```jsx
import React, { createContext, useContext, useState } from 'react';

// Create context
const ThemeContext = createContext();

// Provider component
function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// Component using context
function ThemedButton() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <button 
      onClick={toggleTheme}
      style={{
        backgroundColor: theme === 'light' ? '#fff' : '#333',
        color: theme === 'light' ? '#333' : '#fff'
      }}
    >
      Current theme: {theme}
    </button>
  );
}

// App component
function App() {
  return (
    <ThemeProvider>
      <div>
        <h1>My App</h1>
        <ThemedButton />
      </div>
    </ThemeProvider>
  );
}
```

---

##Que24:- What are the differences between create element vs clone element in react?

##Ans:- 
`createElement` and `cloneElement` are both React functions for creating elements, but they serve different purposes. `createElement` creates new React elements from scratch, while `cloneElement` clones existing React elements and allows you to override their props.

**Key Points:**
- `createElement`: Creates new elements from component type and props
- `cloneElement`: Clones existing elements and merges new props
- `createElement` is used internally by JSX
- `cloneElement` is useful for adding props to existing child elements

**Example:**
```jsx
import React, { cloneElement, createElement } from 'react';

function Button({ children, onClick, ...props }) {
  return (
    <button onClick={onClick} {...props}>
      {children}
    </button>
  );
}

function App() {
  // Using createElement to create new elements
  const newButton = createElement(
    Button,
    { onClick: () => console.log('Created with createElement') },
    'Create Element Button'
  );

  // Using cloneElement to clone and modify existing elements
  const originalButton = <Button>Original Button</Button>;
  const clonedButton = cloneElement(originalButton, {
    onClick: () => console.log('Cloned with cloneElement'),
    style: { backgroundColor: 'blue', color: 'white' }
  });

  return (
    <div>
      {newButton}
      {clonedButton}
    </div>
  );
}
```

---

##Que25:- What is Strict mode in react?

##Ans:- 
Strict mode is a React development tool that helps identify potential problems in your application by enabling additional checks and warnings. It doesn't render any visible UI but activates additional checks and warnings for its descendants.

**Key Points:**
- Development-only feature that doesn't affect production builds
- Identifies components with unsafe lifecycles
- Warns about legacy string ref API usage
- Detects unexpected side effects
- Helps prepare for future React versions

**Example:**
```jsx
import React, { StrictMode, useState, useEffect } from 'react';

function ProblematicComponent() {
  const [count, setCount] = useState(0);

  // This will be called twice in StrictMode to detect side effects
  useEffect(() => {
    console.log('Effect running - this will log twice in StrictMode');
    document.title = `Count: ${count}`;
  }, [count]);

  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}

function App() {
  return (
    <StrictMode>
      <div>
        <h1>My App with StrictMode</h1>
        <ProblematicComponent />
      </div>
    </StrictMode>
  );
}
```

---

##Que26:- What are the different ways to pass data from child component to parent component in react?

##Ans:- 
There are several ways to pass data from child to parent components in React. The most common methods are callback functions, lifting state up, and using context. Since React follows unidirectional data flow, child components communicate with parents through functions passed as props.

**Key Points:**
- Callback functions passed as props
- Lifting state up to common parent
- Using React Context for global state
- Event handlers for user interactions
- Custom hooks for shared logic

**Example:**
```jsx
import React, { useState } from 'react';

// Child component that sends data to parent
function ChildComponent({ onDataSend, onCounterUpdate }) {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = () => {
    onDataSend(inputValue);
    setInputValue('');
  };

  const handleIncrement = () => {
    onCounterUpdate(1);
  };

  return (
    <div>
      <input
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Enter data"
      />
      <button onClick={handleSubmit}>Send to Parent</button>
      <button onClick={handleIncrement}>Increment Parent Counter</button>
    </div>
  );
}

// Parent component that receives data from child
function ParentComponent() {
  const [receivedData, setReceivedData] = useState('');
  const [counter, setCounter] = useState(0);

  const handleDataReceive = (data) => {
    setReceivedData(data);
  };

  const handleCounterUpdate = (increment) => {
    setCounter(prev => prev + increment);
  };

  return (
    <div>
      <h2>Parent Component</h2>
      <p>Received Data: {receivedData}</p>
      <p>Counter: {counter}</p>
      
      <ChildComponent 
        onDataSend={handleDataReceive}
        onCounterUpdate={handleCounterUpdate}
      />
    </div>
  );
  }
  ```

---

##Que27:- What are protected routes in react?

##Ans:- 
Protected routes in React are routes that require authentication or authorization before users can access them. They check if a user is logged in or has the necessary permissions, and redirect to a login page or show an error if access is denied.

**Key Points:**
- Routes that require authentication/authorization
- Check user login status or permissions
- Redirect unauthorized users to login page
- Can be implemented using React Router
- Often use higher-order components or custom hooks

**Example:**
```jsx
import React from 'react';
import { Navigate } from 'react-router-dom';

// Protected route component
function ProtectedRoute({ children, isAuthenticated }) {
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

// Usage in routing
function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route 
        path="/dashboard" 
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated}>
            <Dashboard />
          </ProtectedRoute>
        } 
      />
    </Routes>
  );
}
```

---

##Que28:- What are the differences between client side and server side rendering?

##Ans:- 
Client-side rendering (CSR) and server-side rendering (SSR) are two different approaches to rendering web applications. CSR renders content in the browser using JavaScript, while SSR renders content on the server before sending it to the browser.

**Key Points:**
- **CSR**: Renders in browser, faster navigation, requires JavaScript
- **SSR**: Renders on server, better SEO, faster initial load
- **CSR**: Single page application approach
- **SSR**: Traditional web application approach

**Example:**
```jsx
import React, { useState, useEffect } from 'react';

// Client-side rendering example
function ClientSideComponent() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setData({ message: 'Data loaded on client side' });
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <h2>Client-Side Rendered Content</h2>
      <p>{data.message}</p>
    </div>
  );
}

// App component
function App() {
  return (
    <div>
      <h1>My App</h1>
      <ClientSideComponent />
    </div>
  );
}
```

---

##Que29:- What is Reconciliation in React?

##Ans:- 
Reconciliation in React is the process by which React updates the DOM to match the current component tree. It's React's internal algorithm that determines what changes need to be made to the DOM when your component state or props change.

**Key Concepts:**

### **What is Reconciliation?**
- React's diffing algorithm that compares the new virtual DOM tree with the previous one
- Determines the most efficient way to update the real DOM
- Minimizes DOM operations for better performance

### **How it Works:**

1. **Virtual DOM Comparison**: React creates a virtual representation of the DOM and compares it with the previous version
2. **Diffing Algorithm**: Identifies what has changed between the old and new virtual DOM trees
3. **Minimal Updates**: Only updates the parts of the real DOM that actually changed
4. **Batch Updates**: Groups multiple updates together for efficiency

### **Key Principles:**

1. **Same Type Elements**: If two elements are of the same type, React updates only the changed attributes
2. **Different Type Elements**: If elements are different types, React destroys the old tree and builds a new one
3. **Key Prop**: Helps React identify which items have changed, been added, or removed in lists

### **Example:**

```jsx
// Initial render
<div>
  <h1>Hello</h1>
  <p>World</p>
</div>

// After state change
<div>
  <h1>Hello</h1>
  <p>React</p>  // Only this changes
</div>
```

React's reconciliation will:
- Keep the `<div>` and `<h1>` elements (same type)
- Only update the text content of the `<p>` element
- Not recreate the entire DOM tree

### **Performance Benefits:**
- **Faster Updates**: Only changes what's necessary
- **Efficient Rendering**: Avoids expensive DOM operations
- **Smooth User Experience**: Minimizes layout thrashing

### **Key Prop Example:**
```jsx
// Without key - React might recreate all items
{items.map(item => <li>{item.name}</li>)}

// With key - React can efficiently update only changed items
{items.map(item => <li key={item.id}>{item.name}</li>)}
```

Reconciliation is what makes React fast and efficient - it's the "magic" behind React's performance optimizations!
