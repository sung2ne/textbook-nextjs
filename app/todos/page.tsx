import AddTodoForm from './components/AddTodoForm';

interface Todo {
  id: number;
  title: string;
  done: boolean;
}

async function getTodos(): Promise<Todo[]> {
  // 실제로는 데이터베이스에서 가져옵니다
  return [
    { id: 1, title: 'Next.js 공부하기', done: false },
    { id: 2, title: '블로그 글 쓰기', done: true },
  ];
}

export default async function TodosPage() {
  const todos = await getTodos();

  return (
    <main>
      <h1>할 일 목록</h1>
      <AddTodoForm />  {/* Client Component */}
      <ul>
        {todos.map((todo) => (
          <li
            key={todo.id}
            style={{
              textDecoration: todo.done ? 'line-through' : 'none',
              color: todo.done ? '#999' : 'inherit',
            }}
          >
            {todo.title}
          </li>
        ))}
      </ul>
    </main>
  );
}
