const { all, get, run } = require('../config/db');

const User = {
  create: (user) => {
    const id = 'user-' + Date.now() + '-' + Math.random().toString(36).substr(2, 6);
    run(
      'INSERT INTO users (id, name, email, password, role, avatar, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [id, user.name, user.email, user.password, 'user', user.avatar || null, new Date().toISOString(), new Date().toISOString()]
    );
    return { id, name: user.name, email: user.email, role: 'user' };
  },

  findByEmail: (email) => get('SELECT * FROM users WHERE email = ?', [email]),

  findById: (id) => get('SELECT id, name, email, role, avatar, created_at FROM users WHERE id = ?', [id]),

  getAll: () => all('SELECT id, name, email, role, avatar, created_at FROM users ORDER BY created_at DESC'),

  updateRole: (id, role) => {
    run('UPDATE users SET role = ? WHERE id = ?', [role, id]);
  },

  delete: (id) => {
    run('DELETE FROM users WHERE id = ?', [id]);
  },
};

module.exports = User;