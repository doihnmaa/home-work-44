import { useContext } from "react";
import { AppContext } from "../context/AppContext";

export default function UserList() {
  const { users } = useContext(AppContext);

  return (
    <div>
      <h2>Список користувачів:</h2>
      <ul>
        {users.map((u, i) => (
          <li key={i}>{u}</li>
        ))}
      </ul>
    </div>
  );
}
