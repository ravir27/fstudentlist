import { useState } from "react";

function App() {
  const [student, setStudent] = useState("");
  const [favorites, setFavorites] = useState([]);

  function addStudent() {
    if (student.trim() === "") return;
    setFavorites([...favorites, student]);
    setStudent("");
  }

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-3">Favorite Students List</h1>

      <input
        type="text"
        className="border p-2 rounded"
        placeholder="Enter student name"
        value={student}
        onChange={(e) => setStudent(e.target.value)}
      />

      <button
        onClick={addStudent}
        className="ml-2 px-4 py-2 bg-blue-600 text-white rounded"
      >
        Add
      </button>

      <ul className="mt-4 list-disc pl-6">
        {favorites.map((name, index) => (
          <li key={index} className="font-semibold">
            {name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
