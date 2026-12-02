# Ex04 Simple Calculator - React Project
## Date:01-12-2026
## Name : RITHISH R
## Reg No : 212224040278

## AIM
To  develop a Simple Calculator using React.js with clean and responsive design, ensuring a smooth user experience across different screen sizes.

## ALGORITHM
### STEP 1
Create a React App.

### STEP 2
Open a terminal and run:
  <ul><li>npx create-react-app simple-calculator</li>
  <li>cd simple-calculator</li>
  <li>npm start</li></ul>

### STEP 3
Inside the src/ folder, create a new file Calculator.js and define the basic structure.

### STEP 4
Plan the UI: Display screen, number buttons (0-9), operators (+, -, *, /), clear (C), and equal (=).

### STEP 5
Create a new file Calculator.css in src/ and add the styling.

### STEP 6
Open src/App.js and modify it.

### STEP 7
Start the development server.
  npm start

### STEP 8
Open http://localhost:3000/ in the browser.

### STEP 9
Test the calculator by entering numbers and operations.

### STEP 10
Fix styling issues and refine content placement.

### STEP 11
Deploy the website.

### STEP 12
Upload to GitHub Pages for free hosting.

## PROGRAM
# index.html
```

<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Simple Calculator</title>
  </head>

  <body>
    <div id="root"></div>

    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>

```
# package.json
```

{
  "name": "rithish-simple-calculator",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  },
  "devDependencies": {
    "vite": "^6.0.0"
  }
}

```

# App.css
```

.page {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 24px;
}

.calculator {
  width: 370px;
  max-width: 100%;
  padding: 27px;
  border-radius: 28px;
  background: #ffffff;
  border: 1px solid #e3e8ef;
  box-shadow: 0 22px 55px rgba(28, 48, 75, 0.12);
}

.top-line {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #66758a;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 1.8px;
}

.brand-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #0e9f91;
}

.version {
  margin-left: auto;
  color: #9aa6b5;
}

header {
  margin: 27px 0 22px;
}

.eyebrow {
  color: #0e9f91;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 2px;
  margin-bottom: 7px;
}

h1 {
  color: #172b4d;
  font-size: 25px;
  letter-spacing: -0.7px;
}

.subtitle {
  color: #8793a4;
  font-size: 12px;
  margin-top: 7px;
}

.display {
  min-height: 125px;
  padding: 17px 18px;
  border-radius: 18px;
  background: #edf7f6;
  text-align: right;
  overflow: hidden;
}

.display-label {
  display: block;
  color: #7b9b98;
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 1.7px;
}

.screen-value {
  color: #173c3a;
  font-size: 36px;
  font-weight: 700;
  margin-top: 8px;
  white-space: nowrap;
  overflow-x: auto;
}

.active-operation {
  color: #77928f;
  font-size: 11px;
  margin-top: 5px;
  min-height: 14px;
}

.buttons {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
  margin-top: 19px;
}

.key {
  height: 57px;
  border: 1px solid #edf0f4;
  border-radius: 15px;
  background: #f7f9fc;
  color: #263b59;
  font-size: 19px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.15s, background 0.15s;
}

.key:hover {
  background: #eaf0f6;
  transform: translateY(-2px);
}

.key:active {
  transform: scale(0.96);
}

.key.utility {
  background: #e8f1f3;
  border-color: #e8f1f3;
  color: #27716e;
  font-size: 14px;
}

.key.operator {
  background: #dff3ef;
  border-color: #dff3ef;
  color: #087f73;
  font-size: 22px;
}

.key.zero {
  grid-column: span 2;
}

.key.equals {
  background: #0e9f91;
  border-color: #0e9f91;
  color: white;
  font-size: 23px;
}

.key.equals:hover {
  background: #087f73;
}

footer {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  margin-top: 23px;
  color: #9aa6b5;
  font-size: 10px;
}

footer strong {
  color: #263b59;
  font-size: 12px;
  letter-spacing: 1px;
}

footer small {
  color: #9aa6b5;
  font-size: 10px;
  font-size: 10px;
}

@media (max-width: 420px) {
  .calculator {
    padding: 21px;
  }

  .key {
    height: 53px;
  }
}


```
# App.jsx
```

import React, { useState } from "react";
import "./App.css";

function App() {
  const [display, setDisplay] = useState("0");
  const [firstValue, setFirstValue] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waitingForNumber, setWaitingForNumber] = useState(false);

  // Enter numbers
  const handleNumber = (number) => {
    if (waitingForNumber) {
      setDisplay(number);
      setWaitingForNumber(false);
    } else {
      setDisplay(display === "0" ? number : display + number);
    }
  };

  // Decimal point
  const handleDecimal = () => {
    if (waitingForNumber) {
      setDisplay("0.");
      setWaitingForNumber(false);
    } else if (!display.includes(".")) {
      setDisplay(display + ".");
    }
  };

  // Select operator
  const handleOperator = (nextOperator) => {
    const value = Number(display);

    if (firstValue === null) {
      setFirstValue(value);
    } else if (operator && !waitingForNumber) {
      const result = calculate(firstValue, value, operator);
      setDisplay(String(result));
      setFirstValue(result);
    }

    setOperator(nextOperator);
    setWaitingForNumber(true);
  };

  // Calculation logic
  const calculate = (a, b, op) => {
    if (op === "+") return a + b;
    if (op === "−") return a - b;
    if (op === "×") return a * b;
    if (op === "÷") {
      return b === 0 ? "Error" : a / b;
    }

    return b;
  };

  // Equal button
  const handleEquals = () => {
    if (operator === null || firstValue === null) return;

    const result = calculate(
      firstValue,
      Number(display),
      operator
    );

    setDisplay(
      typeof result === "number"
        ? String(Number(result.toFixed(8)))
        : result
    );

    setFirstValue(null);
    setOperator(null);
    setWaitingForNumber(true);
  };

  // Clear all
  const handleClear = () => {
    setDisplay("0");
    setFirstValue(null);
    setOperator(null);
    setWaitingForNumber(false);
  };

  // Delete last digit
  const handleDelete = () => {
    if (waitingForNumber || display === "Error") {
      setDisplay("0");
      setWaitingForNumber(false);
    } else {
      setDisplay(
        display.length > 1
          ? display.slice(0, -1)
          : "0"
      );
    }
  };

  // Percentage
  const handlePercent = () => {
    if (display !== "Error") {
      setDisplay(String(Number(display) / 100));
    }
  };

  // Positive / Negative
  const handleSign = () => {
    if (display !== "0" && display !== "Error") {
      setDisplay(String(Number(display) * -1));
    }
  };

  // Calculator buttons
  const buttons = [
    { label: "AC", type: "utility", action: handleClear },
    { label: "DEL", type: "utility", action: handleDelete },
    { label: "%", type: "utility", action: handlePercent },
    { label: "÷", type: "operator", action: () => handleOperator("÷") },

    { label: "7", action: () => handleNumber("7") },
    { label: "8", action: () => handleNumber("8") },
    { label: "9", action: () => handleNumber("9") },
    { label: "×", type: "operator", action: () => handleOperator("×") },

    { label: "4", action: () => handleNumber("4") },
    { label: "5", action: () => handleNumber("5") },
    { label: "6", action: () => handleNumber("6") },
    { label: "−", type: "operator", action: () => handleOperator("−") },

    { label: "1", action: () => handleNumber("1") },
    { label: "2", action: () => handleNumber("2") },
    { label: "3", action: () => handleNumber("3") },
    { label: "+", type: "operator", action: () => handleOperator("+") },

    { label: "+/−", type: "utility", action: handleSign },
    { label: "0", type: "zero", action: () => handleNumber("0") },
    { label: ".", action: handleDecimal },
    { label: "=", type: "equals", action: handleEquals }
  ];

  return (
    <main className="page">
      <section className="calculator">

        <div className="top-line">
          <span className="brand-dot"></span>
          <span>DAILY TOOLS</span>
          <span className="version">CALC / 01</span>
        </div>

        <header>
          <p className="eyebrow">QUICK MATH</p>
          <h1>Simple Calculator</h1>
          <p className="subtitle">
            A clean space for everyday calculations
          </p>
        </header>

        <div className="display">
          <span className="display-label">RESULT</span>

          <div className="screen-value" aria-live="polite">
            {display}
          </div>

          <div className="active-operation">
            {firstValue !== null && operator
              ? `${firstValue} ${operator}`
              : "Ready to calculate"}
          </div>
        </div>

        <div className="buttons">
          {buttons.map((button) => (
            <button
              key={button.label}
              className={`key ${button.type || ""}`}
              onClick={button.action}
              type="button"
            >
              {button.label}
            </button>
          ))}
        </div>

        <footer>
          <span>Designed & developed by</span>
          <strong>RITHISH R</strong>
          <small>Register No: 212224040278</small>
        </footer>

      </section>
    </main>
  );
}

export default App;

```
# index.css
```

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, Helvetica, sans-serif;
  background: #f1f5f9;
  min-height: 100vh;
}

```
# main.jsc
```

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

```


## OUTPUT
![alt text](image.png)

## RESULT
The program for developing a simple calculator in React.js is executed successfully.
