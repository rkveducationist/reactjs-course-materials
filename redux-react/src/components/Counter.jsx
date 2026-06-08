import { useSelector, useDispatch } from "react-redux";
import { increment, decrement } from "../features/counterSlice";

function Counter() {
    const count = useSelector(
        (state) => state.counter.count
    );

    const dispatch = useDispatch();

    return (
        <div>
            <h2>Count: {count}</h2>

            <button type="button" onClick={() => dispatch(increment())}>Increment</button>
            <button type="button" onClick={() => dispatch(decrement())}>Decrement</button>
        </div>
    );
}

export default Counter;