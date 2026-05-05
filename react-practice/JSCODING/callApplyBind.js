// Create your own implementation of call, apply, or bind


// Example:
export const example = () => {
  const person = {
    name: 'John',
    sayHi: function() {
      return `Hi, I'm ${this.name}`;
    }
  };

  const anotherPerson = { name: 'Jane' };

  // call - calls immediately
  console.log(person.sayHi.call(anotherPerson)); // "Hi, I'm Jane"

  // apply - same but with array
  console.log(person.sayHi.apply(anotherPerson)); // "Hi, I'm Jane"

  // bind - returns function to call later
  const boundFn = person.sayHi.bind(anotherPerson);
  console.log(boundFn()); // "Hi, I'm Jane"
};
