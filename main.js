// main.js

import { createTask, validateString } from './taskUtils.js';

try {
  const task = createTask('Write blog', 'Draft an article about Node.js modules');
  console.log('✅ Created Task:', task);
} catch (err) {
  console.error('❌ Error:', err.message);
}
