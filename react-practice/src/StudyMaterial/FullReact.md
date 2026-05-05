Que 1. What is React and why was it created?
Ans:- React is an open-source JavaScript library, designed and developed by Facebook (now Meta). It is used for creating dynamic and interactive user interfaces, particularly for single-page applications (SPAs).
**Why was React created?**

- **Performance Issues**: Traditional DOM manipulation was slow and inefficient
- **Complex State Management**: Managing UI state across large applications was difficult
- **Component Reusability**: Need for reusable UI components
- **Virtual DOM**: React introduced Virtual DOM for efficient updates
- **Declarative Approach**: Makes code more predictable and easier to debug
  **Key Features:**
- Component-based architecture
- Virtual DOM for performance
- Unidirectional data flow
- JSX syntax
- Rich ecosystem and community support

---

Que 2. What are the main features of React?
Ans:- 1. \*_Component-Based Architecture_

- Reusable, modular UI components
- Each component has its own state and lifecycle
- Promotes code reusability and maintainability


    2. **Virtual DOM**

- In-memory representation of the real DOM
- Faster updates through diffing algorithm
- Only updates changed parts of the DOM

3.  **JSX (JavaScript XML)**

- Syntax extension that allows writing HTML-like code in JavaScript
- Makes code more readable and easier to write
- Gets transpiled to JavaScript

4.  **Unidirectional Data Flow**

- Data flows in one direction (parent to child)
- Makes data flow predictable and easier to debug
- State changes trigger re-renders

5.  **React Hooks**

- Allow functional components to use state and lifecycle methods
- useState, useEffect, useContext, etc.

6.  **Rich Ecosystem**

- Large community and extensive third-party libraries
- React Router, Redux, Material-UI, etc.

---

Que 3. What is JSX?

Ans: JSX (JavaScript XML) is a syntax extension for JavaScript that allows us to write HTML-like code in JavaScript. It makes code more readable and easier to write, and it gets transpiled into JavaScript.

**Key Points:**

- **Not a separate language** - it's JavaScript with XML-like syntax
- **Must be transpiled** - browsers can't read JSX directly
- **Makes React components more intuitive** - looks like HTML but is JavaScript
- **Allows embedding expressions** - can use JavaScript variables and functions inside JSX

---

Que 4. Can browsers read JSX directly?

Ans: No, browsers cannot read JSX directly. JSX must be transpiled into JavaScript before browsers can execute it.

**Why JSX needs transpilation:**

- **Browsers only understand JavaScript** - JSX is not valid JavaScript
- **JSX is syntactic sugar** - it makes writing React components easier
- **Transpilation process** - JSX gets converted to `React.createElement()` calls
- **Build tools handle this** - Babel, Webpack, Vite, etc.

---

Que 5. What is the difference between Element and Component
Ans:
**React Element:**

- **Definition**: A plain object describing what you want to appear on the screen
- **Immutable**: Cannot be changed once created
- **Lightweight**: Just a description, not the actual DOM node
- **Not reusable**: Each element is specific to its use case
- **Example**: `<h1>Hello World</h1>`

**React Component:**

- **Definition**: A function or class that returns React elements
- **Reusable**: Can be used multiple times with different props
- **Can have state**: Components can manage their own state
- **Can have lifecycle**: Components have lifecycle methods
- **Example**:
  ```jsx
  function Welcome(props) {
    return <h1>Hello, {props.name}</h1>;
  }
  ```

---

Que 6. What are the different types of Components? / difference between functional and class components?
Ans:
**1. Functional Components (Function-based)**

- **Definition**: JavaScript functions that return JSX
- **Modern approach**: Preferred in modern React development
- **Use Hooks**: Can use React Hooks for state and lifecycle
- **Simpler syntax**: Easier to read and write

**2. Class Components (Class-based)**

- **Definition**: ES6 classes that extend React.Component
- **Legacy approach**: Still used in older codebases
- **Built-in state**: Have built-in state and lifecycle methods
- **More verbose**: Require more boilerplate code

---

Que 7. What is the Virtual DOM?

Ans: Virtual DOM (VDOM) is a lightweight JavaScript representation of the real DOM. When any state changes, the Virtual DOM is compared with the real DOM, and only those nodes that have changes are updated. This means it will not update the whole DOM, making the app work faster.

Que 8. How does the virtual DOM work?
Ans:

1. **Initial Render**: React creates a Virtual DOM tree
2. **State Change**: When state changes, React creates a new Virtual DOM tree
3. **Diffing Process**: React compares (diffs) the new Virtual DOM with the previous one
4. **Reconciliation**: React updates only the changed nodes in the real DOM
5. **Batch Updates**: Multiple changes are batched together for efficiency

---

Que 9. What is the difference between Virtual DOM and Real DOM?
Ans:
**Virtual DOM:**

- **Definition**: Lightweight JavaScript representation of the real DOM
- **Location**: Exists only in memory (JavaScript object)
- **Speed**: Fast to create, update, and manipulate
- **Purpose**: Optimizes performance by minimizing direct DOM operations
- **Management**: Managed by React
- **Updates**: Only updates when React decides it's necessary
  **Real DOM:**
- **Definition**: Actual DOM tree in the browser
- **Location**: Rendered in the browser
- **Speed**: Slow to manipulate (expensive operations)
- **Purpose**: What users actually see and interact with
- **Management**: Managed by the browser
- **Updates**: Updates immediately when changed

---

Que 10. What is the Reconciliation process?
Ans: Reconciliation is the process of comparing (diffing) between the Virtual DOM and the Real DOM to determine what changes need to be made to the actual DOM.

---

Que 11. What is React Fiber?
Ans: React Fiber is the new reconciliation engine in React 16+ that enables incremental rendering and better performance optimization.
**What is React Fiber?**

- **Definition**: Complete rewrite of React's reconciliation algorithm
- **Purpose**: Enables incremental rendering and better user experience
- **Introduced**: React 16 (2017)
- **Key Feature**: Allows React to pause, abort, or prioritize work
  **Key Features of React Fiber:**
  **1. Incremental Rendering**
- Can split work into chunks and spread it over multiple frames
- Prevents blocking the main thread
- Enables smooth animations and interactions
  **2. Priority-based Updates**
- High priority: User interactions (clicks, typing)
- Medium priority: Data fetching
- Low priority: Animations, transitions
  **3. Interruptible Work**
- Can pause work to handle high-priority updates
- Can resume work later
- Better responsiveness
  **How React Fiber Works:**

**Before Fiber (Stack Reconciler):**

- Synchronous rendering
- Could block the main thread
- All updates processed at once
  **After Fiber (Fiber Reconciler):**
- Asynchronous rendering
- Non-blocking main thread
- Work can be interrupted and resumed

---

Que 12. What are props in React?
Ans: React Props (Properties) are used to pass data from one component to another component. They are immutable data that cannot be changed by the receiving component.
**What are Props?**

- **Definition**: Read-only data passed from parent to child components
- **Immutable**: Cannot be modified by the receiving component
- **One-way data flow**: Data flows from parent to child
- **Purpose**: Enable component communication and reusability

---

Que 13. What is state in React?
Ans: State is a mutable object that stores the data for a component. It can be updated and causes the component to re-render when changed.
**What is State?**

- **Definition**: Internal data storage for a component
- **Mutable**: Can be updated using setState or useState
- **Local**: Belongs to the component that owns it
- **Purpose**: Manages component's internal data and triggers re-renders

---

Que 14. Can we update props in React?
Ans: No, you cannot directly update props in React. Props are immutable and read-only. However, you can update props indirectly by changing the state in the parent component.
**Why Props Cannot Be Updated:**

- **Immutable**: Props are read-only and cannot be modified
- **One-way data flow**: Data flows from parent to child only
- **React principle**: Props are passed down, not up
- **Prevents side effects**: Maintains predictable data flow

---

Que 15. What are children props?
Ans: Children props are a special prop in React that allows you to pass content between the opening and closing tags of a component. It enables component composition and makes components more flexible and reusable.
**What are Children Props?**

- **Definition**: Special prop that contains content between component tags
- **Purpose**: Enables component composition and content passing
- **Access**: Available as `props.children` or destructured as `{ children }`
- **Type**: Can be any React element, string, number, or array
  **Basic Example:**

````jsx
// Parent Component
function App() {
  return (
    <Card>
      <h2>Card Title</h2>
      <p>Card content goes here</p>
    </Card>
  );
}
// Child Component
function Card({ children }) {
  return (
    <div className="card">
      {children}
    </div>
  );
}
---------------------------------------------------------------------------------------------
Que 16. What is the render method?
Ans: The render method is a required method in React class components that returns JSX elements to be displayed on the screen.
**Key Points:**
- Required in class components
- Returns JSX, null, or React elements
- Called automatically by React
- Should be a pure function (no side effects)
- Cannot return undefined
**Example:**
```jsx
class Welcome extends React.Component {
  render() {
    return <h1>Hello, {this.props.name}</h1>;
  }
}
````

## **Functional Components:** No render method needed - return JSX directly from function body.
---------------------------------------------------------------------------------------------
Que 17. What happens when you call setState?
Ans: When you call setState, React schedules a state update and triggers a re-render of the component. The process involves several steps to ensure efficient updates.
**What Happens Step by Step:**
**1. State Update Scheduling**

- React doesn't immediately update the state
- Adds the update to a queue for batching
- Multiple setState calls are batched together
  **2. State Reconciliation**
- React compares the new state with the current state
- Creates a new state object (immutable update)
- Merges the new state with the existing state
  **3. Component Re-render**
- React calls the render method
- Creates a new Virtual DOM tree
- Compares with the previous Virtual DOM (diffing)
  **4. DOM Update**
- Only the changed parts are updated in the real DOM
- React applies the minimal necessary changes

---------------------------------------------------------------------------------------------

Que 18. Is setState synchronous or asynchronous?
Ans: setState is **asynchronous** in React. React doesn't immediately update the state when you call setState, and the state update might not be reflected immediately.
**Why setState is Asynchronous:**
**1. Performance Optimization**

- React batches multiple setState calls together
- Prevents unnecessary re-renders
- Improves overall app performance
  **2. Consistency**
- Ensures state updates are consistent
- Prevents race conditions
- Maintains predictable behavior
  **3. DOM Updates**
- React needs to calculate the minimal DOM changes
- Batches updates to avoid multiple DOM manipulations
- More efficient than immediate updates

---------------------------------------------------------------------------------------------

Que 19. How do you update state based on previous state?
Ans: You should use functional updates when the new state depends on the previous state. This ensures you get the most current state value and prevents stale state issues.
**Why Use Functional Updates?**
**1. Stale State Problem**

- setState is asynchronous
- Multiple setState calls can use stale state values
- Functional updates always get the latest state
  **2. Race Conditions**
- Prevents race conditions in rapid state updates
- Ensures consistency across multiple updates
- More predictable behavior
  **Functional Component - useState:**
  **❌ Wrong Way (Stale State):**

```jsx
function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => {
    // This can cause stale state issues
    setCount(count + 1);
    setCount(count + 1);
    // Result: count increases by 1, not 2!
  };

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increment}>Increment Twice</button>
    </div>
  );
}
```

**✅ Correct Way (Functional Updates):**

````jsx
function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => {
    // Functional updates ensure fresh state
    setCount(prevCount => prevCount + 1);
    setCount(prevCount => prevCount + 1);
    // Result: count increases by 2!
  }
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increment}>Increment Twice</button>
    </div>
  );
}
---------------------------------------------------------------------------------------------
Que 20. What are lifecycle methods in React?
Ans: Lifecycle methods are special methods that React calls at different stages of a component's life. In functional components, they are replaced by the useEffect hook.
**What are Lifecycle Methods?**
- **Definition**: Methods React calls during different phases of a component's life
- **Purpose**: Handle side effects, data fetching, cleanup, and component updates
- **Phases**: Mounting, Updating, Unmounting
- **Modern**: useEffect hook replaces lifecycle methods in functional components

**Functional Components - useEffect Hook:**

**1. componentDidMount Equivalent:**
useEffect(() => {
  // Runs once after component mounts
  fetchData();
}, []); // Empty dependency array

**2. componentDidUpdate Equivalent:**
useEffect(() => {
  // Runs when userId changes
  fetchUser(userId);
}, [userId]); // Dependency array

**3. componentWillUnmount Equivalent:**

useEffect(() => {
  const timer = setInterval(() => {
    // Do something
  }, 1000);

  return () => clearInterval(timer); // Cleanup function
}, []);
---------------------------------------------------------------------------------------------
Que 21. What are Hooks in React?
Ans:- Hooks are special functions that let you “hook into” React features from functional components (no classes needed). They enable state, lifecycle/side‑effects, context, refs, and memoization in a simple, composable way.

Why Hooks?
- Simplify component logic compared to classes
- Reuse logic via custom hooks (share, test, and compose)
- Better separation of concerns (multiple effects instead of one big lifecycle)
Rules of Hooks:
- Only call hooks at the top level (not inside loops, conditions, or nested functions)
- Only call hooks from React components or custom hooks

---------------------------------------------------------------------------------------------
Que 22. Why were Hooks introduced?
Ans:- To solve pain points with classes and enable better code reuse and composition in functional components.
- Reduce class complexity: avoid "this" binding, verbose lifecycles, and scattered logic
- Co-locate related logic: use multiple effects instead of one big lifecycle method
- Reuse stateful logic: custom hooks replace HOCs/render props boilerplate
- Simpler mental model: functions + hooks for state and side effects
- Better testing: hook-driven logic is easier to unit test
- Gradual adoption: works alongside existing components, no rewrite needed
- Enable future features: aligns with concurrent rendering and performance improvements
---------------------------------------------------------------------------------------------
Que 23. What is useState? How does useState work internally?
Ans:- useState is a React Hook that lets functional components add local, reactive state. It returns a tuple: the current state value and a setter function to update it.

Basic usage:
```jsx
const [count, setCount] = useState(0);
setCount(prev => prev + 1);
````

How useState works (conceptually):

- Hook slot per render: React maintains a linked list/array of hooks for each component (by call order). Each `useState` call consumes the next slot.
- State cell: Each slot stores the current state value and a queue of pending updates.
- Setter function: `setState` enqueues an update (value or updater fn). React schedules a re-render of that component (and may batch updates).
- Functional updates: When you pass a function to `setState`, React calls it with the latest state during processing, avoiding stale closures.
- Render -> commit: On re-render, React processes the queue in order to compute the next state, runs render with that state, then commits minimal DOM changes.
- Identity: The setter function is stable across renders (its reference doesn’t change), so it’s safe to pass to children/memoized callbacks.
- Batching: Multiple `setState` calls in the same event loop tick are batched to a single render for performance.

Key patterns:

- Initialize from props only once:

```jsx
const [value, setValue] = useState(() => deriveInitial(props)); // lazy init
```

- Update based on previous state:

```jsx
setValue((prev) => prev + 1); // use functional update
```

- Store objects/arrays immutably:

```jsx
setUser((prev) => ({ ...prev, name: "John" }));
setItems((prev) => [...prev, newItem]);
```

Common pitfalls:

- Don’t mutate state directly (won’t trigger re-render, breaks predictability)
- Don’t call hooks conditionally (order must be consistent across renders)
- Beware stale closures; prefer functional updates when using prior state

When to use useState vs others:

- useState: local, simple state tied to a single component
- useReducer: complex transitions or multiple related fields
- useContext: read shared/global state (with a provider)

---

Que 24. What is useEffect? How does it work?
Ans:- useEffect is a React Hook for running side effects in functional components (e.g., data fetching, subscriptions, timers, DOM interactions). It runs after render and can clean up when dependencies change or the component unmounts.

Basic usage:

```jsx
useEffect(() => {
  document.title = `Count: ${count}`; // side effect
}); // no deps → runs after every render
```

Dependency array behavior:

- No array: runs after every render
- Empty array []: runs once after the first render (mount)
- [dep1, dep2]: runs after mount and whenever any listed dependency changes

Cleanup function (avoids leaks):

```jsx
useEffect(() => {
  const id = setInterval(() => setTick(t => t + 1), 1000);
  return () => clearInterval(id); // runs on unmount or before next effect when deps change
}, []);
---------------------------------------------------------------------------------------------
Que 25. What is the dependency array in useEffect?
Ans:- The dependency array is the second argument to `useEffect` that tells React when to re-run the effect. React re-runs the effect after render only if any dependency value has changed since the previous render.
Behaviors:
- No array: `useEffect(fn)` → runs after every render
- Empty array: `useEffect(fn, [])` → runs once after mount (and on unmount via cleanup)
- With deps: `useEffect(fn, [a, b])` → runs on mount and whenever `a` or `b` changes
---------------------------------------------------------------------------------------------
Que 26. How do you cleanup in useEffect?
Ans:- Return a cleanup function from your effect. React runs this cleanup before the effect re-runs (when dependencies change) and when the component unmounts.

Timers/intervals:

useEffect(() => {
  const id = setInterval(tick, 1000);
  return () => clearInterval(id); // cleanup
}, []);

Rules:
- Always cleanup resources you create (timers, listeners, subscriptions)
- Cleanup runs on unmount and before the next effect when any dependency changes
- Keep effects focused; split unrelated concerns into separate effects
---------------------------------------------------------------------------------------------
Que 27. What is useContext?
Ans:- useContext is a React Hook that lets you read a context value from the nearest matching Provider, avoiding prop drilling (passing props down many levels).

Basic flow:
- Create a context: `const ThemeContext = createContext('light')`
- Provide a value: `<ThemeContext.Provider value={theme}>...</ThemeContext.Provider>`
- Consume it below the provider: `const theme = useContext(ThemeContext)`
Example:
import { createContext, useContext } from 'react';

const ThemeContext = createContext('light');

function App() {
  return (
    <ThemeContext.Provider value="dark">
      <Toolbar />
    </ThemeContext.Provider>
  );
}
function Toolbar() {
  const theme = useContext(ThemeContext);
  return <div data-theme={theme}>Toolbar</div>;
}
When to use:
- Shared read-mostly values (theme, locale, current user, feature flags)
- Avoiding prop drilling across many component layers
---------------------------------------------------------------------------------------------
Que 28. What is useReducer?
Ans:- useReducer is a Hook for managing complex state transitions with a reducer (state, action) → newState. It’s useful when state logic involves multiple sub-values or when the next state depends on the previous one.

function reducer(state, action){
  switch(action.type){
    case 'increment': return { count: state+1};
    case 'decrement': return { count: state-1};
    case 'reset': return { count: 0};
    default:
      return state;
  }
}
const [state, dispatch]= useReducer(reducer,{count:0});

function Counter(){
  retrun (
          <button onClick={() => dispatch({ type: 'increment' })}>Increment</button>
  )
}

When to use:
- Related fields updated together
- Complex transitions
- Want predictable actions and easier testing
- Pairs well with Context for global state
---------------------------------------------------------------------------------------------
Que 29: What is useRef?
Ans:- useRef is a Hook that lets you hold a mutable value that persists across renders without causing re-renders when it changes. Commonly used to access DOM nodes or store instance-like variables.
DOM access:

function FocusInput() {
  const inputRef = useRef(null);
  useEffect(() => { inputRef.current?.focus(); }, []);
  return <input ref={inputRef} placeholder="Auto-focused" />;
}
Notes:
- Changing `ref.current` does not trigger a re-render
- Use for DOM refs, timers, external lib instances, previous values, or flags
- For reading/writing layout synchronously, consider `useLayoutEffect`
---------------------------------------------------------------------------------------------
Que 30. What is useMemo? When should you use useMemo?
Ans:- useMemo memoizes the result of an expensive calculation so it recomputes only when its dependencies change, avoiding unnecessary work on re-renders.

Basic usage:
const filtered = useMemo(() => {
  return items
    .filter(it => it.active)
    .sort((a, b) => a.name.localeCompare(b.name));
}, [items]);

When to use:
- Expensive compute (filter/sort/derive) on large data
- Derived data where inputs rarely change
- Stabilize derived props passed to memoized children (with React.memo)
---------------------------------------------------------------------------------------------
Que 31. What is useCallback?
Ans:- useCallback memoizes a function so the same function reference is returned across renders unless its dependencies change. This helps prevent unnecessary re-renders of memoized children receiving that function as a prop.

Basic usage:
const handleSelect = useCallback((id) => {
  setSelected(prev => new Set(prev).add(id)); // functional update keeps deps small
}, []); // stable reference until deps change
return <ItemList items={items} onSelect={handleSelect} />; // pairs with React.memo
When to use:
- Passing callbacks to `React.memo` children
- Stable handlers used inside other hooks’ dependency arrays
- Lists/tables where each row gets a callback prop
---------------------------------------------------------------------------------------------
Que 32. What is useLayoutEffect?
Ans:- useLayoutEffect is similar to useEffect, but it runs synchronously after all DOM mutations and before the browser paints the screen. This makes it useful for reading layout from the DOM and making synchronous visual updates to prevent flicker.

Key difference from useEffect:
- useEffect: Runs asynchronously after paint (non-blocking)
- useLayoutEffect: Runs synchronously before paint (blocking)

When to use:
- Measuring DOM elements (width, height, position)
- Preventing visual flicker when making DOM mutations
- Animations that need to be synchronized with layout

Example:
function Tooltip({ children }) {
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const tooltipRef = useRef(null);
  useLayoutEffect(() => {
    if (tooltipRef.current) {
      const rect = tooltipRef.current.getBoundingClientRect();
      setPosition({ top: rect.top, left: rect.left });
    }
  }, []); // Measure before paint to prevent flicker
  return <div ref={tooltipRef} style={{ position: 'absolute', ...position }}>
    {children}
  </div>;
}
---------------------------------------------------------------------------------------------
Que 33. Can you create custom Hooks? What are the benefits of custom Hooks? How do you share logic between components using Hooks?
Ans:- Yes, you can create custom Hooks. Custom Hooks are JavaScript functions that start with "use" and can call other Hooks. They let you extract and reuse stateful logic between components.

Benefits of custom Hooks:
- Code reuse: Share logic across multiple components
- Separation of concerns: Keep components focused on UI, logic in hooks
- Easier testing: Test hook logic independently from components
- Cleaner components: Reduce complexity in component code
- Composition: Combine multiple hooks to build complex functionality

How to create a custom Hook:

function useCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue);
  const increment = () => setCount(prev => prev + 1);
  const decrement = () => setCount(prev => prev - 1);
  const reset = () => setCount(initialValue);
  return { count, increment, decrement, reset };
}
Using the custom Hook in components:

function Counter() {
  const { count, increment, decrement, reset } = useCounter(0);
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}
---------------------------------------------------------------------------------------------
Que 34. How do you handle events in React?
Ans:- React uses SyntheticEvents, a wrapper around native browser events that provides consistent behavior across browsers. Event handlers are passed as props with camelCase names (onClick, onChange, onSubmit).
Basic event handling:

function Button() {
  const handleClick = () => {
    console.log('Button clicked');
  };
  
  return <button onClick={handleClick}>Click me</button>;
}
**What is event pooling?**
Event pooling was a React optimization (removed in React 17) where SyntheticEvent objects were reused across different event handlers. This meant:
- Events were nullified after the event handler finished
- You couldn't access event properties asynchronously without calling e.persist()

Example of old behavior (React 16 and earlier):
function handleClick(e) {
  setTimeout(() => {
    console.log(e.type); // Would be null without e.persist()
  }, 1000);
  e.persist(); // Required to keep event object
}

Key differences from DOM events:
- React events are SyntheticEvents (cross-browser compatible)
- Events are pooled (reused) for performance
- Event propagation works the same (bubbling/capturing)
- Can use e.stopPropagation() and e.preventDefault()
- All events follow camelCase naming convention
---------------------------------------------------------------------------------------------
Que 36. What are controlled components? What are uncontrolled components? When would you use uncontrolled components? How do you create controlled form inputs?
Ans:- 

**What are controlled components?**
Controlled components are form elements where React controls the value through state. The component's value is always tied to React state, and changes are handled through onChange handlers.


function ControlledInput() {
  const [value, setValue] = useState('');
  
  return (
    <input
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  );
}

**What are uncontrolled components?**
Uncontrolled components are form elements where the DOM itself manages the value. React doesn't control the input value directly; you use refs to access the DOM element's value.

function UncontrolledInput() {
  const inputRef = useRef(null);
  
  const handleSubmit = () => {
    console.log(inputRef.current.value); // Access value via ref
  };
  
  return (
    <input
      ref={inputRef}
      defaultValue="initial value" // Use defaultValue, not value
    />
  );
}

**When to use uncontrolled components:**
1. **Simple forms**: When you only need values on submit
2. **File inputs**: File inputs are always uncontrolled (read-only)
3. **Third-party libraries**: When integrating libraries that manage their own state
4. **Performance**: For very large forms with many inputs (less re-renders)
5. **Quick prototyping**: Faster to implement for simple cases

**How to create controlled form inputs:**

Single input:

const [name, setName] = useState('');
<input value={name} onChange={(e) => setName(e.target.value)} />


Multiple inputs:
const [formData, setFormData] = useState({
  name: '',
  email: '',
  age: ''
});

const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value
  });
};

<input name="name" value={formData.name} onChange={handleChange} />
<input name="email" value={formData.email} onChange={handleChange} />
<input name="age" value={formData.age} onChange={handleChange} />
---------------------------------------------------------------------------------------------
Que 37. What is the difference between onChange and onInput?
Ans:- 
**onChange:**
- Fires when the element loses focus (blur event) after the value has changed
- Fires after the user commits a change (e.g., typing and then clicking away)
- Most commonly used for form inputs in React
- Fires once per change cycle (when element loses focus)
- Standard behavior: fires when value changes AND element loses focus

**onInput:**
- Fires immediately on every keystroke/change, while the element is still focused
- Fires in real-time as the user types
- Useful for live updates (like character counters, search suggestions)
- Fires multiple times during typing
- Standard behavior: fires on every single input event
**Examples:**

onChange (standard form behavior):
function Form() {
  const [value, setValue] = useState('');
  
  // Fires after user types and clicks away
  const handleChange = (e) => {
    setValue(e.target.value);
    console.log('Changed to:', e.target.value);
  };
  
  return <input value={value} onChange={handleChange} />;
}

onInput (real-time updates):

function SearchBox() {
  const [query, setQuery] = useState('');
  const [charCount, setCharCount] = useState(0);
  
  // Fires on every keystroke
  const handleInput = (e) => {
    const newValue = e.target.value;
    setQuery(newValue);
    setCharCount(newValue.length); // Updates immediately
  };
  
  return (
    <div>
      <input value={query} onInput={handleInput} />
      <p>Characters: {charCount}</p>
    </div>
  );
}
---------------------------------------------------------------------------------------------
Que 38. What is state management? What are the different ways to manage state in React? What is lifting state up?
Ans:- 

**What is state management?**
State management refers to how you store, update, and share data (state) across your React application. It determines where state lives, how it's accessed, and how it's modified.

**Different ways to manage state in React:**

1. **Local Component State (useState/useReducer)**
   - State managed within a single component
   - Use for: Component-specific UI state, form inputs, toggles
   ```jsx
   const [count, setCount] = useState(0);
   ```

2. **Lifting State Up**
   - Moving state to the nearest common ancestor
   - Use for: Sharing state between sibling components
   ```jsx
   function Parent() {
     const [sharedState, setSharedState] = useState(0);
     return (
       <>
         <ChildA value={sharedState} />
         <ChildB setValue={setSharedState} />
       </>
     );
   }
   ```

3. **Context API (useContext)**
   - Global state shared across component tree
   - Use for: Theme, user auth, language settings
   ```jsx
   const ThemeContext = createContext();
   function App() {
     return (
       <ThemeContext.Provider value="dark">
         <Component />
       </ThemeContext.Provider>
     );
   }
   ```

4. **External State Management Libraries**
   - Redux: Predictable state container with actions/reducers
   - Zustand: Lightweight state management
   - Recoil: Facebook's state management library
   - MobX: Observable state management
   - Use for: Complex applications, global app state, server state



**What is lifting state up?**
Lifting state up is the process of moving state from a child component to its closest common ancestor (parent) so that multiple sibling components can share and update the same state.

**Why lift state up?**
- When two or more components need to share the same state
- When child components need to communicate with each other
- To maintain a single source of truth
- To avoid prop drilling through multiple levels

**Example - Before (state in child):**
```jsx
function ChildA() {
  const [count, setCount] = useState(0);
  return <div>Count: {count}</div>;
}

function ChildB() {
  // Can't access count from ChildA
  return <div>No access to count</div>;
}
```

**Example - After (lifting state up):**
```jsx
function Parent() {
  const [count, setCount] = useState(0);
  return (
    <>
      <ChildA count={count} />
      <ChildB setCount={setCount} />
    </>
  );
}

function ChildA({ count }) {
  return <div>Count: {count}</div>;
}

function ChildB({ setCount }) {
  return <button onClick={() => setCount(c => c + 1)}>Increment</button>;
}

---------------------------------------------------------------------------------------------
Que 39. What is Context API? When should you use Context API? What are the limitations of Context API? How do you create a context? How do you consume a context? What is the Provider pattern?
Ans:- 
**What is Context API?**
Context API is React's built-in solution for sharing data (state) across multiple components without passing props through every level of the component tree (avoiding prop drilling). It allows you to create global data that can be accessed by any component in the tree.

**How to create a context:**

import { createContext } from 'react';

// Create the context
const ThemeContext = createContext('light'); // Default value

// Or create without default
const UserContext = createContext(null);
**How to consume a context (Provider pattern):**

import { createContext, useContext, useState } from 'react';

// Step 1: Create context
const ThemeContext = createContext();

// Step 2: Create Provider component
function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');
  
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// Step 3: Use Provider to wrap components
function App() {
  return (
    <ThemeProvider>
      <Header />
      <Main />
    </ThemeProvider>
  );
}

// Step 4: Consume context in any child component
function Header() {
  const { theme, setTheme } = useContext(ThemeContext);
  
  return (
    <header style={{ background: theme === 'dark' ? '#333' : '#fff' }}>
      <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
        Toggle Theme
      </button>
    </header>
  );
}
**What is the Provider pattern?**
The Provider pattern is where you wrap your component tree with a Context.Provider component that supplies values to all descendant components. Components nested inside can access the context value using useContext.
---------------------------------------------------------------------------------------------
Que 40. What is React Router?
Ans:- React Router is a routing library for React applications that enables navigation between different components/views in a single-page application (SPA) based on the URL. It allows you to build multi-page experiences in a React app without full page reloads.

**What React Router does:**
- Maps URLs to React components
- Enables navigation without page reloads
- Maintains browser history (back/forward buttons work)
- Supports nested routes and dynamic routing
- Provides URL-based navigation in SPAs

**Basic setup:**
```jsx
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/users">Users</Link>
      </nav>
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/users" element={<Users />} />
      </Routes>
    </BrowserRouter>
  );
}
```
**Navigation:**
```jsx
import { useNavigate, useLocation, useParams } from 'react-router-dom';

function UserProfile() {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams(); // Get route params
  
  const goBack = () => {
    navigate(-1); // Go back in history
  };
  
  return (
    <div>
      <p>User ID: {id}</p>
      <button onClick={() => navigate('/users')}>Back to Users</button>
    </div>
  );
}
```

**Dynamic routes:**
```jsx
// Route definition route parameter
<Route path="/users/:id" element={<UserProfile />} />

// Access params
function UserProfile() {
  const { id } = useParams(); // { id: "123" }
  return <div>User {id}</div>;
}
```

**Nested routes:**
```jsx
<Routes>
  <Route path="/users" element={<Users />}>
    <Route path=":id" element={<UserDetail />} />
    <Route path="new" element={<NewUser />} />
  </Route>
</Routes>

// Users component with Outlet
function Users() {
  return (
    <div>
      <h1>Users</h1>
      <Outlet /> {/* Renders nested routes */}
    </div>
  );
}
```

**Common hooks:**
- `useNavigate()`: Programmatic navigation
- `useParams()`: Access route parameters
- `useLocation()`: Current location object
- `useSearchParams()`: URL query parameters
- `useMatch()`: Match info for current route

**Protected routes:**
```jsx
function PrivateRoute({ children }) {
  const isAuthenticated = useAuth();
  
  return isAuthenticated ? children : <Navigate to="/login" />;
}

<Route path="/dashboard" element={
  <PrivateRoute><Dashboard /></PrivateRoute>
} />
```
---------------------------------------------------------------------------------------------
Que 41. What is the difference between BrowserRouter and HashRouter?
Ans:- 
| BrowserRouter | HashRouter |
|---------------|------------|
| Uses History API | Uses hash (#) |
| Clean URLs (`/users`) | Hash URLs (`/#/users`) |
| Requires server config | No server config needed |
| Better SEO | Limited SEO |
| Modern standard | Legacy approach |
| Server must handle all routes | Hash ignored by server |

**BrowserRouter example:**
```jsx
import { BrowserRouter } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/users" element={<Users />} />
      </Routes>
    </BrowserRouter>
  );
}
// URL: https://example.com/users
```

**HashRouter example:**
```jsx
import { HashRouter } from 'react-router-dom';

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/users" element={<Users />} />
      </Routes>
    </HashRouter>
  );
}
// URL: https://example.com/#/users
```
**When to use each:**
- **BrowserRouter**: Production apps, when you control server config, need SEO, modern apps
- **HashRouter**: Static hosting (GitHub Pages), legacy browsers, quick prototypes, when you can't configure server
--------------------------------------------------------------------------------------------
Que 42. What is the difference between Link and NavLink?
Ans:- 

**Link:**
- Basic navigation component
- Renders as an anchor tag (`<a>`)
- Navigates without page reload
- No automatic styling for active routes
- Simple, lightweight

**NavLink:**
- Enhanced version of Link
- Automatically applies active styles/classes when route matches
- Useful for navigation bars/menus
- Can customize active/inactive states
- More features, slightly more overhead

**Key differences:**

| Link | NavLink |
|------|---------|
| Basic navigation | Navigation with active state |
| No active styling | Applies activeClassName/activeStyle |
| Simpler, lighter | More features |
| Good for general links | Perfect for navigation menus |
| Manual active detection | Automatic active detection |

**Link example:**
```jsx
import { Link } from 'react-router-dom';

function Navigation() {
  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
      <Link to="/contact">Contact</Link>
    </nav>
  );
}
```

**NavLink example:**
```jsx
import { NavLink } from 'react-router-dom';

function Navigation() {
  return (
    <nav>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/about">About</NavLink>
      <NavLink to="/contact">Contact</NavLink>
    </nav>
  );
}
// Automatically adds "active" class to matching route
```

**NavLink with custom active styling:**
```jsx
// Using activeClassName
<NavLink 
  to="/about" 
  activeClassName="active-link"
>
  About
</NavLink>

// Using activeStyle
<NavLink 
  to="/about"
  activeStyle={{ fontWeight: 'bold', color: 'blue' }}
>
  About
</NavLink>

// Exact match
<NavLink 
  to="/"
  exact
  activeClassName="active"
>
  Home
</NavLink>
```

**When to use:**
- **Link**: General navigation, simple links, when you don't need active styling
- **NavLink**: Navigation bars, menus, tabs, when you need visual feedback for active route
---------------------------------------------------------------------------------------------
Que 43. What are protected routes? How do you implement protected routes?
Ans:- 

**What are protected routes?**
Protected routes are routes that require authentication or authorization before allowing access. They redirect unauthenticated users to a login page or restrict access based on user roles/permissions.

**Basic protected route implementation:**
```jsx
import { Navigate } from 'react-router-dom';

function PrivateRoute({ children }) {
  const isAuthenticated = checkAuth(); // Your auth logic
  
  return isAuthenticated ? children : <Navigate to="/login" />;
}

// Usage
<Route path="/dashboard" element={
  <PrivateRoute>
    <Dashboard />
  </PrivateRoute>
} />
```

**Using custom hook for auth:**
```jsx
import { Navigate, useLocation } from 'react-router-dom';

function useAuth() {
  // Your authentication logic
  const [user, setUser] = useState(null);
  // ... auth check
  return { user, isAuthenticated: !!user };
}

function PrivateRoute({ children }) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  
  if (!isAuthenticated) {
    // Save attempted location for redirect after login
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  
  return children;
}
```

**Redirect after login:**
```jsx
function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/dashboard';
  
  const handleLogin = () => {
    // Perform login
    login();
    navigate(from, { replace: true });
  };
  
  return <button onClick={handleLogin}>Login</button>;
}
```

**Role-based protected routes:**
```jsx
function RoleProtectedRoute({ children, allowedRoles }) {
  const { user, isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }
  
  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" />;
  }
  
  return children;
}

// Usage
<Route path="/admin" element={
  <RoleProtectedRoute allowedRoles={['admin', 'superadmin']}>
    <AdminPanel />
  </RoleProtectedRoute>
} />
```

**Alternative: Route wrapper component:**
```jsx
function ProtectedRoute({ element: Component, ...rest }) {
  const isAuthenticated = useAuth();
  
  return (
    <Route
      {...rest}
      element={
        isAuthenticated ? <Component /> : <Navigate to="/login" />
      }
    />
  );
}

// Usage (older pattern, less common in v6)
<ProtectedRoute path="/dashboard" element={<Dashboard />} />
```

**Complete example:**
```jsx
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Home />} />
        
        {/* Protected routes */}
        <Route path="/dashboard" element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        } />
        <Route path="/profile" element={
          <PrivateRoute>
            <Profile />
          </PrivateRoute>
        } />
        <Route path="/admin" element={
          <RoleProtectedRoute allowedRoles={['admin']}>
            <AdminPanel />
          </RoleProtectedRoute>
        } />
      </Routes>
    </BrowserRouter>
  );
}

function PrivateRoute({ children }) {
  const { isAuthenticated } = useAuth();
  
  return isAuthenticated ? children : <Navigate to="/login" />;
}
--------------------------------------------------------------------------------------------
Que 44. What is React.memo? When should you use React.memo?
Ans:- React.memo is a Higher-Order Component (HOC) that memoizes functional components. It prevents unnecessary re-renders by comparing props using shallow comparison. If props haven't changed, React.memo returns the cached component output instead of re-rendering.
**How it works:**
React.memo wraps your component and performs a shallow comparison of props. If props are the same (by reference), it skips re-rendering and returns the previous render result.
**Basic usage:**

import React from 'react';

const MyComponent = React.memo(function MyComponent({ name, age }) {
  console.log('Rendering...'); // Only logs when props change
  return <div>{name} - {age} years old</div>;
});

// Component will only re-render if name or age changes
export default MyComponent;
```
--------------------------------------------------------------------------------------------
Que 45. What is PureComponent? What is the difference between React.memo and PureComponent?
Ans:- 
**What is PureComponent?**
PureComponent is a class component that automatically implements `shouldComponentUpdate` with a shallow prop and state comparison. It's React's built-in optimization for class components to prevent unnecessary re-renders.

**PureComponent (Class Component):**
```jsx
import React, { PureComponent } from 'react';

class MyComponent extends PureComponent {
  render() {
    const { name, age } = this.props;
    return <div>{name} - {age} years old</div>;
  }
}

// Automatically does shallow comparison of props and state
// Only re-renders if props/state changed
```

**Regular Component vs PureComponent:**
```jsx
// Regular Component - always re-renders when parent updates
class RegularComponent extends React.Component {
  render() {
    return <div>{this.props.name}</div>;
  }
}

// PureComponent - only re-renders if props/state change
class OptimizedComponent extends React.PureComponent {
  render() {
    return <div>{this.props.name}</div>;
  }
}
```
**Difference between React.memo and PureComponent:**

**1. Component Type:**
- **React.memo**: For functional components
- **PureComponent**: For class components only

**2. Comparison Scope:**
- **React.memo**: Only compares props (shallow comparison)
- **PureComponent**: Compares both props and state (shallow comparison)
**3. Syntax:**
```jsx
// React.memo (Functional Component)
const MyComponent = React.memo(function MyComponent({ name }) {
  return <div>{name}</div>;
});

// PureComponent (Class Component)
class MyComponent extends PureComponent {
  render() {
    return <div>{this.props.name}</div>;
  }
}
--------------------------------------------------------------------------------------------
Que 46. What is code splitting?
Ans:- 
**What is code splitting?**
Code splitting is a technique to split your application bundle into smaller chunks that can be loaded on-demand. Instead of loading the entire application at once, you load only the code needed for the current route or feature, improving initial load time and performance.

**Why use code splitting?**
- Reduces initial bundle size
- Faster initial page load
- Better user experience
- Load code only when needed
- Better caching (smaller chunks update independently)

**React.lazy and Suspense:**

import { lazy, Suspense } from 'react';

// Lazy load component
const LazyComponent = lazy(() => import('./LazyComponent'));

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <LazyComponent />
    </Suspense>
  );
}
--------------------------------------------------------------------------------------------
Que 47. What is lazy loading? How do you implement lazy loading in React? What is React.lazy? What is Suspense? How does Suspense work? What are the limitations of Suspense? What is the difference between lazy and Suspense?
Ans:- 
**What is lazy loading?**
Lazy loading is a technique to defer loading resources until they are actually needed. In React, it means loading components or modules only when they are required, rather than bundling everything upfront. This reduces the initial bundle size and improves initial load performance.

**Benefits of lazy loading:**
- Smaller initial bundle size
- Faster initial page load
- Better performance
- Reduced memory usage
- Improved user experience

**What is React.lazy?**
React.lazy is a function that allows you to dynamically import a component. It returns a Promise that resolves to a module with a default export containing a React component. React.lazy enables code splitting at the component level.

**Basic syntax:**
```jsx
import { lazy } from 'react';

const LazyComponent = lazy(() => import('./LazyComponent'));
```

**How React.lazy works:**
1. Takes a function that returns a dynamic import
2. Returns a lazy component that loads on-demand
3. Component must be wrapped in Suspense
4. Component must have a default export

**Implementing lazy loading:**
```jsx
import { lazy, Suspense } from 'react';

// Lazy load component
const LazyComponent = lazy(() => import('./LazyComponent'));

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <LazyComponent />
    </Suspense>
  );
}
```

**Route-based lazy loading:**
```jsx
import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Dashboard = lazy(() => import('./pages/Dashboard'));

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div>Loading page...</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

**What is Suspense?**
Suspense is a React component that lets you "wait" for some code to load and display a fallback UI (loading indicator) while waiting. It's used to handle async operations like lazy loading components, data fetching, or any asynchronous work.


**What are the limitations of Suspense?**

**1. Only works with default exports:**
```jsx
// ✅ Works - default export
const Component = lazy(() => import('./Component'));

// ❌ Doesn't work directly - named export
const Component = lazy(() => import('./Component').then(m => m.NamedExport));
// Need to transform:
const Component = lazy(() => 
  import('./Component').then(module => ({ default: module.NamedExport }))
);
```

**2. Must be wrapped in Suspense:**
```jsx
// ❌ Error: A component suspended while responding to synchronous input
const LazyComponent = lazy(() => import('./Component'));
return <LazyComponent />; // Needs Suspense wrapper

// ✅ Correct
return (
  <Suspense fallback={<div>Loading...</div>}>
    <LazyComponent />
  </Suspense>
);
```

**3. No Server-Side Rendering (SSR):**
- React.lazy doesn't work with SSR
- Use dynamic imports with SSR frameworks like Next.js
- Need different approach for SSR environments

**4. Error handling:**
- Suspense doesn't handle errors
- Need Error Boundary to catch loading errors
```jsx
import { ErrorBoundary } from 'react-error-boundary';

<ErrorBoundary fallback={<ErrorComponent />}>
  <Suspense fallback={<div>Loading...</div>}>
    <LazyComponent />
  </Suspense>
</ErrorBoundary>
```

**5. Nested Suspense:**
- Can nest Suspense boundaries
- Inner Suspense can override outer fallback

**Difference between lazy and Suspense:**

**React.lazy:**
- Function that enables lazy loading
- Creates a lazy component
- Handles the dynamic import
- Returns a component that loads on-demand
- Only works with default exports

**Suspense:**
- React component
- Handles the loading state
- Shows fallback UI while loading
- Catches suspended components
- Provides loading feedback to users
--------------------------------------------------------------------------------------------
Que 48. What is debouncing? How do you implement debouncing in React?
Ans:- 
**What is debouncing?**
Debouncing delays the execution of a function until after a specified time period has passed since the last time it was invoked. If the function is called again within that time period, the timer resets. It ensures the function only executes once after the user stops triggering it.
**Debouncing analogy:**
Like an elevator door - it waits until no one has entered for a few seconds before closing.

**How debouncing works:**
1. Function is called
2. Timer starts (e.g., 500ms)
3. If function is called again before timer expires, timer resets
4. Function executes only after timer completes without interruption
5. Process repeats for subsequent calls

**Basic debouncing example:**
```jsx
import { useState, useEffect } from 'react';

function SearchInput() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);

  useEffect(() => {
    // Debounce: Wait 500ms after user stops typing
    const timer = setTimeout(() => {
      if (query) {
        // Perform search API call
        fetchResults(query).then(setResults);
      }
    }, 500);

    return () => clearTimeout(timer); // Clear on new input
  }, [query]);

  return (
    <input
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      placeholder="Search..."
    />
  );
}
```

**Custom useDebounce hook:**
```jsx
import { useState, useEffect } from 'react';

function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}

// Usage
function SearchComponent() {
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  useEffect(() => {
    if (debouncedSearchTerm) {
      // API call only happens after 500ms of no typing
      performSearch(debouncedSearchTerm);
    }
  }, [debouncedSearchTerm]);

  return (
    <input
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
    />
  );
}

--------------------------------------------------------------------------------------------
Que 49. What is throttling? How do you implement throttling in React?
Ans:- 
**What is throttling?**
Throttling limits how often a function can be executed. It ensures the function runs at most once per specified time period, regardless of how many times it's called. The function executes at regular intervals, maintaining a consistent execution rate.

**Throttling analogy:**
Like a vending machine - you can press the button multiple times, but it only dispenses once per second.

**How throttling works:**
1. Function is called
2. Check if enough time has passed since last execution
3. If time threshold met, execute function and update last execution time
4. If time threshold not met, ignore the call
5. Function executes at most once per time interval

**Basic throttling example:**
```jsx
import { useState, useEffect } from 'react';

function ScrollComponent() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let lastTime = 0;
    const throttle = (callback) => {
      const now = Date.now();
      if (now - lastTime >= 100) {
        callback();
        lastTime = now;
      }
    };

    const handleScroll = () => {
      throttle(() => {
        setScrollY(window.scrollY);
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return <div>Scroll Y: {scrollY}</div>;
}
```

**Custom useThrottle hook:**
```jsx
import { useState, useEffect, useRef } from 'react';

function useThrottle(value, limit) {
  const [throttledValue, setThrottledValue] = useState(value);
  const lastRan = useRef(Date.now());

  useEffect(() => {
    const handler = setTimeout(() => {
      if (Date.now() - lastRan.current >= limit) {
        setThrottledValue(value);
        lastRan.current = Date.now();
      }
    }, limit - (Date.now() - lastRan.current));

    return () => {
      clearTimeout(handler);
    };
  }, [value, limit]);

  return throttledValue;
}

// Usage
function ScrollTracker() {
  const [scrollPosition, setScrollPosition] = useState(0);
  const throttledPosition = useThrottle(scrollPosition, 100);

  useEffect(() => {
    const handleScroll = () => {
      setScrollPosition(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return <div>Position: {throttledPosition}</div>;
}
--------------------------------------------------------------------------------------------
Que 50. What causes unnecessary re-renders? How do you prevent unnecessary re-renders?
Ans:- 
**Common causes of unnecessary re-renders:**
- Passing new function instances every render (inline handlers) to memoized children
- Creating new objects/arrays inline as props (`{{}}`, `[]`) so identity changes
- Recomputing heavy derived values on every render without memoization
- Large parent state/props changes causing many children to re-render
- Context providers recreating `value` object each render
- Unstable `key` props or changing keys unnecessarily
- Mutating state (breaking referential equality) instead of immutable updates

**Core prevention techniques:**
- Use `React.memo` for pure presentational children to skip re-render if props are shallow-equal
- Use `useCallback` for stable function identities passed to memoized children
- Use `useMemo` for stable object/array props and heavy computations
- Lift state only when needed; colocate state to minimize affected subtree
- Memoize context `value` with `useMemo`; split contexts if values change at different rates
- Keep render inputs minimal: avoid deriving props inline; precompute outside JSX
- Ensure immutable updates so references change only when actual data changes

**Additional tips:**
- Don’t put unnecessary state in parents; keep it as low as possible in the tree
- Split large components into memoized subcomponents with clear, stable props
- Prefer selectors with memoization for global state (e.g., `useSelector` with equality fn)
- Use proper, stable `key` for lists; avoid using index when order can change
- Profile with React DevTools Profiler to pinpoint wasted renders

**When not to micro-optimize:**
- Skip memoization if components are tiny and renders are cheap; memo adds comparison cost
- Optimize only after identifying a real re-render bottleneck

--------------------------------------------------------------------------------------------
Que 51. What is the key prop and why is it important?
Ans:- `key` is a special prop that helps React identify which items in a list have changed, been added, or removed. Keys must be stable, predictable, and unique among siblings.
**Why it matters (reconciliation):**
- React uses `key` during the diffing process to match previous and next children efficiently
- With stable keys, React preserves component instances, state, and DOM where possible
- With missing/unstable keys, React may recreate DOM/components unnecessarily, causing state loss or visual glitches

**Good key rules:**
- Unique among siblings (not globally unique)
- Stable across renders (does not change if item position changes)
- Derived from persistent identifiers (e.g., database `id`)

**Avoid as keys:**
- Array index when list can reorder, insert, or delete
- Non-stable values (random numbers, timestamps)

**Example: correct keys using item ids**
export default function TodoList({ todos }) {
  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>{todo.title}</li>
      ))}
    </ul>
  );
}
-------------------------------------------------------------------------------------------
Que 52. What are Higher-Order Components (HOC)?How do you create a Higher-Order Component?What are the use cases of HOC?What are the limitations of HOC?
Ans:- 

**Definition:**
A Higher-Order Component (HOC) is a function that takes a component and returns a new component with enhanced behavior or additional props. Signature: `const Enhanced = hoc(BaseComponent)`.

HOCs are a pattern for reusing component logic (before Hooks became common). Today, Hooks are often preferred, but HOCs are still found in many codebases and libraries.

**Basic HOC pattern:**
```jsx
function withExtraProps(WrappedComponent) {
  return function EnhancedComponent(props) {
    const extra = { injectedAt: Date.now() };
    return <WrappedComponent {...props} {...extra} />;
  };
}

// Usage
function User({ name, injectedAt }) {
  return <div>{name} (loaded at {injectedAt})</div>;
}

const UserWithTime = withExtraProps(User);
```

**Example: HOC for loading state (functional components):**
```jsx
function withLoading(Component) {
  return function WithLoadingComponent({ isLoading, fallback = 'Loading...', ...rest }) {
    if (isLoading) return <div>{fallback}</div>;
    return <Component {...rest} />;
  };
}

function List({ items }) {
  return (
    <ul>
      {items.map((it) => (
        <li key={it.id}>{it.title}</li>
      ))}
    </ul>
  );
}

const ListWithLoading = withLoading(List);
```

**Example: HOC for memoizing props shape (composing with React.memo):**
```jsx
function withStableHandlers(Component) {
  return function StableHandlers(props) {
    const onClick = React.useCallback(() => props.onClick?.(), [props.onClick]);
    return <Component {...props} onClick={onClick} />;
  };
}

const ButtonBase = ({ onClick, children }) => <button onClick={onClick}>{children}</button>;

const Button = React.memo(withStableHandlers(ButtonBase));
```

**Use cases:**
- Cross-cutting concerns: analytics, logging, error boundaries (pattern), feature flags
- Conditional rendering: loading/empty/error states
- Data fetching/injection: provide data as props (historically via HOCs)
- Access control: hide/redirect based on auth/role
- Performance: inject memoized handlers/derived props

**Limitations and caveats:**
- Wrapper hell: multiple HOCs lead to deep wrapper trees that complicate debugging
- Prop collisions: HOC-injected prop names may conflict with consumer props
- Static methods lost: need to hoist non-React statics (`hoist-non-react-statics`) manually
- Refs don’t pass through by default: must use `React.forwardRef` inside HOC to forward refs
- Obscured component tree: DevTools shows wrappers instead of actual components
- Re-render patterns: HOC can cause extra renders if it creates new props each render
- Less ergonomic vs Hooks: today, custom hooks are usually simpler and more composable

**Best practices:**
- Prefix injected props (e.g., `hocSomething`) or document them clearly
- Pass through unknown props using the spread operator: `<WrappedComponent {...props} />`
- Preserve displayName for DevTools: `Enhanced.displayName = \`withX(${WrappedComponent.displayName || WrappedComponent.name || 'Component'})\``
- Hoist statics when needed: `hoistNonReactStatics(Enhanced, WrappedComponent)`
- Combine with `React.memo` carefully to avoid unnecessary updates
- Prefer Hooks for new code; use HOCs for interop with existing patterns/libs

**HOC vs Render Props vs Hooks:**
- HOC: wraps a component, injects props; good for reuse but can nest wrappers
- Render Props: pass a function child; explicit but adds extra render layer
- Hooks: reuse logic without changing component hierarchy; usually preferred today

**Forwarding refs in HOC (important):**
```jsx
const withForwardedRef = (Wrapped) => {
  const Component = (props, ref) => <Wrapped ref={ref} {...props} />;
  return React.forwardRef(Component);
};
```

**Key takeaways:**
- HOCs are functions that enhance components by injecting behavior/props
- Useful for cross-cutting concerns and legacy patterns
- Prefer custom Hooks in modern React; use HOCs when integrating with older libraries or when you truly need component wrapping

--------------------------------------------------------------------------------------------