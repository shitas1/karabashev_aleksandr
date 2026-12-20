import { useEffect, useState } from 'react';
import { getTasks, createTask, updateTaskStatus, deleteTask } from './api.js';

const statusNames = {
  new: 'Новая',
  in_progress: 'В работе',
  done: 'Готово',
};

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    loadTasks();
  }, []);

  async function loadTasks() {
    try {
      setTasks(await getTasks());
    } catch (e) {
      setError(e.message);
    }
  }

  async function handleAdd(event) {
    event.preventDefault();
    try {
      await createTask({ title, description });
      setTitle('');
      setDescription('');
      setError('');
      loadTasks();
    } catch (e) {
      setError(e.message);
    }
  }

  async function handleStatus(id, status) {
    try {
      await updateTaskStatus(id, status);
      setError('');
      loadTasks();
    } catch (e) {
      setError(e.message);
    }
  }

  async function handleDelete(id) {
    try {
      await deleteTask(id);
      setError('');
      loadTasks();
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <div className="page">
      <h1>Список дел</h1>

      <form className="form" onSubmit={handleAdd}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Название"
          required
        />
        <input
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Описание"
        />
        <button type="submit">Добавить</button>
      </form>

      {error && <p className="error">{error}</p>}

      {tasks.length === 0 ? (
        <p className="empty">Задач пока нет</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>№</th>
              <th>Название</th>
              <th>Описание</th>
              <th>Статус</th>
              <th>Создана</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <tr key={task.id}>
                <td>{task.id}</td>
                <td>{task.title}</td>
                <td>{task.description}</td>
                <td>
                  <select
                    className={'status ' + task.status}
                    value={task.status}
                    onChange={(e) => handleStatus(task.id, e.target.value)}
                  >
                    {Object.keys(statusNames).map((status) => (
                      <option key={status} value={status}>
                        {statusNames[status]}
                      </option>
                    ))}
                  </select>
                </td>
                <td>{new Date(task.created_at).toLocaleString('ru-RU')}</td>
                <td>
                  <button className="delete" onClick={() => handleDelete(task.id)}>
                    Удалить
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
