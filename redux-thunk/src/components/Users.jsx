import { useSelector, useDispatch } from "react-redux";
import { fetchUsers } from "../features/usersSlice";

function Users() {
    const dispatch = useDispatch();

    const { loading, users } = useSelector(
        (state) => state.users
    );

    return (
        <>
            <h2>Users List</h2>

            <button onClick={() => dispatch(fetchUsers())}>
                Load Users
            </button>

            {loading && (<p>loading...</p>)}

            <ul>
                {users.map((user, index) => (
                    <li key={index}>{user}</li>
                ))}
            </ul>
        </>
    );
}


export default Users;