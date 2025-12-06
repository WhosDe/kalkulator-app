import React, { createContext, useContext, useState } from 'react';

// Context untuk Provider
const CalculatorContext = createContext();

// Provider Component
const CalculatorProvider = ({ children }) => {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const inputDigit = (digit) => {
    if (waitingForOperand) {
      setDisplay(String(digit));
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? String(digit) : display + digit);
    }
  };

  const inputDecimal = () => {
    if (waitingForOperand) {
      setDisplay('0.');
      setWaitingForOperand(false);
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.');
    }
  };

  const clear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(false);
  };

  const performOperation = (nextOperation) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operation) {
      const currentValue = previousValue || 0;
      const newValue = calculate(currentValue, inputValue, operation);
      setDisplay(String(newValue));
      setPreviousValue(newValue);
    }

    setWaitingForOperand(true);
    setOperation(nextOperation);
  };

  const calculate = (firstValue, secondValue, operation) => {
    switch (operation) {
      case '+':
        return firstValue + secondValue;
      case '-':
        return firstValue - secondValue;
      case '×':
        return firstValue * secondValue;
      case '÷':
        return secondValue !== 0 ? firstValue / secondValue : 0;
      default:
        return secondValue;
    }
  };

  const value = {
    display,
    inputDigit,
    inputDecimal,
    clear,
    performOperation,
  };

  return (
    <CalculatorContext.Provider value={value}>
      {children}
    </CalculatorContext.Provider>
  );
};

// Custom Hook
const useCalculator = () => {
  const context = useContext(CalculatorContext);
  if (!context) {
    throw new Error('useCalculator harus digunakan dalam CalculatorProvider');
  }
  return context;
};

// Display Component
const Display = () => {
  const { display } = useCalculator();
  
  return (
    <div style={{
      background: '#333',
      color: 'white',
      padding: '30px 20px',
      borderRadius: '10px 10px 0 0',
      textAlign: 'right',
      fontSize: '36px',
      fontFamily: 'monospace',
      minHeight: '80px',
      wordWrap: 'break-word'
    }}>
      {display}
    </div>
  );
};

// Button Component
const Button = ({ value, onClick, style = {} }) => {
  const baseStyle = {
    padding: '25px',
    fontSize: '20px',
    border: 'none',
    borderRadius: '10px',
    cursor: 'pointer',
    fontWeight: 'bold',
    transition: 'all 0.2s'
  };

  return (
    <button
      onClick={() => onClick(value)}
      style={{ ...baseStyle, ...style }}
      onMouseEnter={(e) => e.target.style.opacity = '0.8'}
      onMouseLeave={(e) => e.target.style.opacity = '1'}
    >
      {value}
    </button>
  );
};

// Keypad Component
const Keypad = () => {
  const { inputDigit, inputDecimal, clear, performOperation } = useCalculator();

  const numberStyle = { background: '#f0f0f0', color: '#333' };
  const operatorStyle = { background: '#ff9500', color: 'white' };
  const clearStyle = { background: '#ff3b30', color: 'white', gridColumn: 'span 2' };
  const equalStyle = { background: '#34c759', color: 'white', gridRow: 'span 2' };
  const zeroStyle = { ...numberStyle, gridColumn: 'span 2' };

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '10px',
      padding: '20px',
      background: 'white',
      borderRadius: '0 0 10px 10px'
    }}>
      <Button value="C" onClick={clear} style={clearStyle} />
      <Button value="÷" onClick={performOperation} style={operatorStyle} />
      <Button value="×" onClick={performOperation} style={operatorStyle} />
      
      <Button value={7} onClick={inputDigit} style={numberStyle} />
      <Button value={8} onClick={inputDigit} style={numberStyle} />
      <Button value={9} onClick={inputDigit} style={numberStyle} />
      <Button value="-" onClick={performOperation} style={operatorStyle} />
      
      <Button value={4} onClick={inputDigit} style={numberStyle} />
      <Button value={5} onClick={inputDigit} style={numberStyle} />
      <Button value={6} onClick={inputDigit} style={numberStyle} />
      <Button value="+" onClick={performOperation} style={operatorStyle} />
      
      <Button value={1} onClick={inputDigit} style={numberStyle} />
      <Button value={2} onClick={inputDigit} style={numberStyle} />
      <Button value={3} onClick={inputDigit} style={numberStyle} />
      <Button value="=" onClick={performOperation} style={equalStyle} />
      
      <Button value={0} onClick={inputDigit} style={zeroStyle} />
      <Button value="." onClick={inputDecimal} style={numberStyle} />
    </div>
  );
};

// Main App Component
export default function App() {
  return (
    <CalculatorProvider>
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        fontFamily: 'Arial, sans-serif'
      }}>
        <div style={{ width: '100%', maxWidth: '400px' }}>
          <div style={{ marginBottom: '30px', textAlign: 'center' }}>
            <h1 style={{ fontSize: '36px', fontWeight: 'bold', color: 'white', marginBottom: '10px' }}>
              Kalkulator
            </h1>
            <p style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '14px' }}>
              dengan State Management
            </p>
          </div>
          
          <div style={{
            boxShadow: '0 10px 50px rgba(0, 0, 0, 0.3)',
            borderRadius: '10px',
            overflow: 'hidden'
          }}>
            <Display />
            <Keypad />
          </div>
          
          <div style={{
            marginTop: '20px',
            textAlign: 'center',
            color: 'rgba(255, 255, 255, 0.7)',
            fontSize: '12px'
          }}>
            <p>✓ useState untuk state lokal</p>
            <p>✓ Context API sebagai Provider</p>
            <p>✓ Custom Hook (useCalculator)</p>
          </div>
        </div>
      </div>
    </CalculatorProvider>
  );
}npm run dev