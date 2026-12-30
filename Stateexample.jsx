import React, { useState } from 'react';

function Stateexample() {

    // Declare state variable
    const [count, setCount] = useState(0);

    // Increment function
    const increment = () => {
        setCount(count + 1);
    };

    // Decrement function
    const decrement = () => {
        setCount(count - 1);
    };

    return (
        <div>
            <h2>React State Example</h2>

            <h3>Count: {count}</h3>

            <button onClick={increment}>
                Increment
            </button>

            <button onClick={decrement}>
                Decrement
            </button>

            <button onClick={() => setCount(0)}>
                Reset
            </button>
        </div>
    );
}

export default Stateexample;
