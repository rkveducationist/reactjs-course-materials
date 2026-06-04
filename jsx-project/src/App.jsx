function App() {
  const name = "Rama Krishna";
  const age = 25;
  const isStudent = true;

  return (
    <>
      <h1>Jsx Project</h1>

      {/* Expression */}
      <p>Name: {name}</p>
      <p>Age: {age}</p>

      {/* Javascript Expression */}
      <p>Next Year Age: {age + 1}</p>

      {/* Conditional Rendering */}
      <p>Status: {isStudent ? "Student" : "Not a Student"}</p>

      {/* Inline Styling */}
      <p style={{
        color: "blue", 
        fontSize: "20px"
      }}>This is styled using Jsx</p>

      {/* Multiple Elements */}
      <div>
        <h3>Skills</h3>
        <ul>
          <li>ReactJS</li>
          <li>Java</li>
          <li>DSA</li>
        </ul>
      </div>
    </>
  );
}

export default App;