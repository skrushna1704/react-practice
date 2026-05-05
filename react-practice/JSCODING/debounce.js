// Implement a debounce function
// Should delay function execution until after wait time


export const withoutDebounce=(fn, delay)=>{
    return (...args)=>{
        setTimeout(()=>fn(...args),delay)
    }
}

export const debounce=(fn, delay)=>{
    let timerId = null;
  
    return (...args) => {
      if (timerId) clearTimeout(timerId); // cancel previous timer
  
      // set a new one
      timerId = setTimeout(() => {
        fn(...args); // call the function after delay
      }, delay);
    };
  }
  