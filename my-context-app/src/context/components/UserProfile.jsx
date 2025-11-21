import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";

export default function UserProfile() {
  const { addUser } = useContext(AppContext);
  const [name, setName] = useState("");

  function handleAdd() {
    if (name.trim()) {
      addUser(name);
      setName("");
    }
  }

  return (
    <div>
      <h2>Додати користувача:</h2>
      <input
        placeholder="Введіть ім’я"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={handleAdd}>Додати</button>
    </div>
  );
}
