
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
