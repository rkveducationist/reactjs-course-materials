function Users() {
    const users = ["a", "b", "c"];

    return (
        <>
            <h2>Users List</h2>

            {/* conditional */}
            {users.length > 0 ? (
                <ul>
                    {users.map((user, index) => (
                        <li key={index}>{user}</li>
                    ))}
                </ul>
            ) : (<p>No users found</p>)}
        </>
    );
}

export default Users;