
export const MAX_LENGTH = 120;
export const FILTERS = ['all', 'active', 'done'];

export function cleanText(text) {
  const cleaned = String(text).trim().replace(/\s+/g, ' ');

  if (!cleaned) {
    throw new Error('Write a few words first.');
  }

  if (cleaned.length > MAX_LENGTH) {
    throw new Error(`Keep it to 120 characters: this one has ${cleaned.length}.`);
  }

  return cleaned;
}

export function addTask(tasks, text) {
  const newId = tasks.length
    ? Math.max(...tasks.map((task) => task.id)) + 1
    : 1;

  return [
    ...tasks,
    {
      id: newId,
      text: cleanText(text),
      done: false
    }
  ];
}

export function toggleTask(tasks, id) {
  return tasks.map((task) =>
    task.id === id ? { ...task, done: !task.done } : task
  );
}

export function editTask(tasks, id, text) {
  return tasks.map((task) =>
    task.id === id ? { ...task, text: cleanText(text) } : task
  );
}

export function removeTask(tasks, id) {
  return tasks.filter((task) => task.id !== id);
}

export function clearDone(tasks) {
  return tasks.filter((task) => !task.done);
}

export function filterTasks(tasks, filter) {
  if (filter === 'active') {
    return tasks.filter((task) => !task.done);
  }

  if (filter === 'done') {
    return tasks.filter((task) => task.done);
  }

  return tasks;
}

export function leftText(tasks) {
  if (tasks.length === 0) {
    return 'No tasks yet';
  }

  const remaining = tasks.filter((task) => !task.done).length;

  if (remaining === 0) {
    return 'All done';
  }

  return `${remaining} ${remaining === 1 ? 'task' : 'tasks'} left`;
}
