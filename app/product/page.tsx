// app/todos/page.tsx

import { GET } from "../api/todoItem/route"

export default async function TodosPage() {
  let todos = [];

  try {
    todos = await GET(); // call your server-side GET function
  } catch (error) {
    console.error("Error fetching todos:", error);
    todos = [];
  }

  return (
    <div>
      <h1>Todos</h1>
      <ul>
        {todos.map((todo: any) => (
          <li key={todo.id}>{todo.title}</li>
        ))}
      </ul>
    </div>
  );
}
