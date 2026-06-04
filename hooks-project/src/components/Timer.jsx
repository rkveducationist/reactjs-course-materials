import { useState, useEffect } from "react";

function Timer() {
    const [seconds, setSeconds] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setSeconds((prev) => prev + 1);
        }, 1000);
    }, []);

    return (
        <div 
            style={{
                border: "1px solid black", 
                padding: "10px", 
                margin: "10px"
            }}
        >
            <h2>Timer</h2>
            <h3>{seconds} seconds</h3>
        </div>
    );
}

export default Timer;