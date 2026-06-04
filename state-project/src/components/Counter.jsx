import { useState } from "react";

function Counter({title}) {
    const [count, setCount] = useState(0);

    const increase = () => {
        setCount(count + 1);
    }

    const decrease = () => {
        setCount(count - 1);
    }

    return (
        <>
            <div 
                style={{
                    border: "1px solid black", 
                    padding: "10px", 
                    margin: "10px"
                }}
            >
                <h2>{title}</h2>
                <h3>Count: {count}</h3>

                <button onClick={increase}>Increase</button>
                <button onClick={decrease} style={{marginLeft: "10px"}}>Decrease</button>

            </div>
        </>
    );

}

export default Counter;