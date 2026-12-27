
export const STORAGE_KEY = 'day-board.tasks';

export function saveTasks(storage, tasks) {
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    return true;
  } catch {
    return false;
  }
}

export function loadTasks(storage) {
  try {
    const saved = storage.getItem(STORAGE_KEY);

    if (saved === null) {
      return [];
    }

    const tasks = JSON.parse(saved);

    if (!Array.isArray(tasks)) {
      return [];
    }

    return tasks.filter((task) =>
      task !== null &&
      typeof task === 'object' &&
      Number.isSafeInteger(task.id) &&
      task.id > 0 &&
      typeof task.text === 'string' &&
      task.text.trim().length > 0 &&
      typeof task.done === 'boolean'
    );
  } catch {
    return [];
  }
}
