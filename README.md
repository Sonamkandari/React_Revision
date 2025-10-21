# React_Revision
- Does we directly use react now days ?
- No we don't use react aap directly but there are alot of new frameworks are introduced now days 
- Note we can use react directly but ... if you are making a really production great application, then there are many frameworks like Nextair 
- if you want work with remix and node.js then you should have knowledge of React
- you can also use expo
- DOM - document object model
  
- we can use expo .. using that I can convert my React application into a mobile application
- React Native is also a library which is used to convert a react app into a mobile application
  
# Node modules 
- which ever packets we installed in the application there source code intalled in the node modules most of the times

# Package.json file
- it contains normal files like names and dependencies
- it also contains scripts
- basically it our projects configuration
# SRC FOlder
- source folder contains all the source code
- 
# components in react
- componets are the basic foundations in which we build basic user interfaces of the applications
- React componets are regular JavaScript functions but their names must start with a capital letter or they won't work
  
# Custom components in react
- A componet is a basically a function and 
- first letter of function name in react is always should be in capital letter
 
- JSX
- A componet always return an jsx
- if we want  run a component properly we need to export that component
- 
# Benefits of Component
- components are re usable we create them once and we can use them again and again
  
- Components can render other components but you must never nest their definitions
- when a child components needs some data from parent pass it by props instead of nesting definitions

- if we will not export an component it will throw an error 
- it means which ever component we make it is necessary to export that component

- if you creating an component  and returning something  either it should be single line it should came just after the return statement or either you should use parenthesis


# Type script with react
# Why you required type script ?

- whenever you works on teams on a project therefore it is not preferable to work with javascript ..why?

- type script is javaScript with syntax for types

- type script is strongly typed programming language that builds on javaScript, giving you better tooling at any scale


# Creating an another project only for type script

- npx create-react-app hello-ts
- in this application typescript will be already enabled
  
# what is the difference between npm start and npx

- creating a simple UI  user interface using react with type script
---
- The statement import React from "react"; is a JavaScript ES6 import statement used to include the React library in a file so that React features like JSX and components can work properly
---
- we gave class name to a class in type script because in java script when we create multiple class the compiler get confused which class it is ?
- so for clearing this confusion i type script we gave a class name to a class


- code modularity is so simple and useful
- components are created so that they can be reusable
---
###  Note: CRA (create react app) is dead now and mostly bundlers like vite or parcel are used instead of CRA
---
- ![alt text](image-1.png)

---
-A bundler is a tool that combines all your individual web development files (like JavaScript modules, CSS, and images) into one or a few optimized files (called "bundles").

![alt text](image.png)
---
# props in React
- let first discuss what is code hardcode?
- ChatGPT said:

Hard coding is embedding fixed data directly in a program’s source code, requiring code changes and recompilation to update the data.
---
- Hard coding refers to the practice of embedding fixed data directly into the source code of a program, rather than retrieving it from external sources like configuration files or databases. This means that any changes to the data require modifying the source code and recompiling the program.
---
-- React components use props to communicate with each other . Every parent component can pass some information to its child components by giving them props. props might remind you of HTML attributes, but you can pass any javascript value through them, including objects, arrays, and functions

---
- when data is sent from a parent component to a child component, it's done using props
---
## why React needs unique identification?7


## Destructuring :


## Interactivity
- In React, Hooks allow you to insert logic and interactivity into functional components. They let you “hook into” React’s state, lifecycle, and context features without writing a class.

## What Hooks Are

- Hooks are special functions (like useState, useEffect, useContext, etc.) that let you:
Manage state
Handle side effects
Access context
Reuse logic between components

- use state is a hook in react


## what are states ?
- “If you want your React components to update automatically in response to changes, you need to use state in React.”

- This means: Whenever you want to see any changes reflected in your React UI—for example, when a variable updates, user input changes, or you need to interactively display updated content—you should use state. State is what allows React to react to changes and re-render your UI as needed-

- Every component in react has its own state
![alt text](image-2.png)


## use Effect hook
- **Initialization:** When a component is initialized, useEffect does not run yet.

- **Mounting:** useEffect runs after the component is mounted (rendered to the screen for the first time). This is similar to componentDidMount in class components.

-**Updating:** Whenever state or props change and cause a re-render, useEffect runs again by default (unless you provide dependencies), similar to componentDidUpdate.

-**Unmounting:** useEffect supports a cleanup function that runs before the component unmounts, analogous to componentWillUnmount. This is useful for cleaning timers, subscriptions, or other side effects.

--- 
- useEffect is  also a hook and takes call back functions and second argument of this is a dependency array or dependency List
- 
