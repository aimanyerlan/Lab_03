import React, {useState} from "react";

function StepCounter({initialValue=0, step=1}) {
    const [count, setCount] = useState(initialValue);
    const [history, setHistory] = useState([]);
    const [operationCount, setOperationCount] = useState(0);

    const handleIncrement=() => {
        const newValue = count + step;
        setCount(newValue);
        setHistory([...history, newValue]);
        setOperationCount(operationCount +1);
    };
    const handleDecrement =() => {
        const newValue = count - step;
        setCount(newValue);
        setHistory([...history, newValue]);
        setOperationCount(operationCount +1);
    };

    const handleReset = () => {
        setCount(initialValue);
        setHistory([]);
        setOperationCount(0);
    };

    const lastFive = history.slice(-5);

    return (
        <div style={{ border: "1px solid gray", padding: "10px", margin: "10px"}}>
            <h2>Count: {count}</h2>
            <p>Total operations: {operationCount}</p>
            <button onClick={handleIncrement}>Increment</button>
            <button onClick={handleDecrement}>Decrement</button>
            <h4>Last values:</h4>
            <ul>
                {lastFive.map((value, index) => (
                    <li key={index}>{value}</li>
                ))}
            </ul>
        </div>
    );
}

export default StepCounter;