import UserCard from "./components/UserCard";

function App() {
  return (
    <>
      <h1>Props Demo</h1>
      
      <UserCard name={"Ram"} age={21} isStudent={false} />
      <UserCard name={"Sri"} age={23} isStudent={true} />
      <UserCard name={"John"} age={22} isStudent={false} />
      <UserCard name={"David"} age={20} isStudent={true} />
    </>
  );
}

export default App;