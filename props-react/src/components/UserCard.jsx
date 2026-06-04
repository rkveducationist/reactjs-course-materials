import PropTypes from "prop-types";

function UserCard({name, age, isStudent}) {
    return (
        <div
            style={{
                border: "1px solid black", 
                padding: "10px", 
                margin: "10px"
            }}
        >
            <h2>Name: {name}</h2>
            <p>Age: {age}</p>
            <p>Status: {isStudent ? "Student" : "Working Professional"}</p>
        </div>
    );
}

// default props
UserCard.defaultProps = {
    name: "Guest User", 
    age: 18, 
    isStudent: false,
};

// props validation
UserCard.propTypes = {
    name: PropTypes.string, 
    age: PropTypes.number, 
    isStudent: PropTypes.bool,
};

export default UserCard;