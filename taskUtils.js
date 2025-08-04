// taskUtils.js

export function validateString(str, name = 'Value') {
  if (typeof str !== 'string' || str.trim() === '') {
    throw new Error(`${name} must be a non-empty string`);
  }
}

export function createTask(title, description = '') {
  validateString(title, 'Task title');
  return {
    title,
    description,
    completed: false,
  };
}
