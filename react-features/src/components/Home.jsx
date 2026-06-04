import { useRef } from "react";

function Home() {
    const inputRef = useRef();

    const handleClick = () => {
        inputRef.current.focus();
    }

    return (
        <>
            <h2>Home Page</h2>

            {/* ref example */}
            <input ref={inputRef} placeholder="click button to focus" />
            <button onClick={handleClick}>Focus Input</button>
        </>
    );
}

export default Home;