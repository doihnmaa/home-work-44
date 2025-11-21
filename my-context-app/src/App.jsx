import UserList from "./components/UserList";
import UserProfile from "./components/UserProfile";

export default function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>React Context Demo</h1>
      <UserProfile />
      <UserList />
    </div>
  );
}
