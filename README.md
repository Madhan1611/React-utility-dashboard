# React-utility-dashboard

# React Utility Dashboard

A simple and responsive React application built to practice React functional components, state management using `useState`, event handling, and conditional rendering.

## Project Overview

The React Utility Dashboard contains two interactive utilities:

1. **Counter** – Allows users to increment, decrement, and reset a counter value.
2. **Random Number Generator** – Generates a random integer between 1 and 100 whenever the user clicks the generate button.

The application automatically updates the UI whenever the component state changes.

## Features

### Counter
- Increment the counter value.
- Decrement the counter value.
- Prevent the counter from going below zero.
- Reset the counter to zero.
- Display "Minimum limit reached" when the value is zero.

### Random Number Generator
- Generate a random number between 1 and 100.
- Generate a new number on every button click.
- Display "No number generated yet" before the first generation.

### User Interface
- Clean and simple dashboard design.
- Separate cards for both utilities.
- Responsive CSS styling.
- Interactive buttons with hover effects.

## Technologies Used

- React.js
- JavaScript
- HTML5
- CSS3
- React useState Hook

## Project Structure

```text
react-utility-dashboard/
│
├── public/
│   └── index.html
│
├── src/
│   ├── components/
│   │   ├── Counter.js
│   │   └── RandomNumber.js
│   │
│   ├── App.js
│   ├── App.css
│   └── index.js
│
├── package.json
└── README.md
```

## Installation and Setup

**1. Clone the repository**

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

**2. Navigate to the project folder**

```bash
cd react-utility-dashboard
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm start
```

The application will run at:

`http://localhost:3000`

## Concepts Practiced

- React Functional Components
- React useState Hook
- State Management
- Event Handling
- Conditional Rendering
- JavaScript Math Functions
- Component-Based Architecture
- CSS Styling and Responsive Design

## Expected Output

The dashboard displays two independent utility sections.

- The Counter starts at zero and supports increment, decrement, and reset operations.
- The Random Number Generator displays a random integer between 1 and 100.
- Both sections update dynamically based on user interactions.

## Learning Outcome

This project helped me understand the fundamentals of React development, especially state management, event handling, conditional rendering, and building reusable functional components.

## Author

**Madhan G**

B.E. Electronics and Communication Engineering  
Kingston Engineering College

---

*Developed as part of a React development practice project.*
