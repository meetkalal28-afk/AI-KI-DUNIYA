const { all, get, run } = require('../config/db');

const Membership = {
  getAll: ({ status = 'active', limit, offset }) => {
    let query = 'SELECT * FROM memberships WHERE status = ?';
    const params = [status];

    query += ' ORDER BY created_at DESC';

    if (limit) {
      query += ' LIMIT ?';
      params.push(limit);
    }
    if (offset) {
      query += ' OFFSET ?';
      params.push(offset);
    }

    return all(query, params);
  },

  getById: (id) => get('SELECT * FROM memberships WHERE id = ?', [id]),

  getBySlug: (slug) => get('SELECT * FROM memberships WHERE slug = ?', [slug]),

  create: (membership) => {
    const id = 'mem-' + Date.now() + '-' + Math.random().toString(36).substr(2, 6);
    run(
      `INSERT INTO memberships (id, name, slug, description, price_monthly, price_yearly, features, status, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id, membership.name, membership.slug, membership.description,
        membership.price_monthly, membership.price_yearly,
        membership.features ? JSON.stringify(membership.features) : null,
        membership.status || 'active',
        new Date().toISOString(), new Date().toISOString(),
      ]
    );
    return { id, ...membership };
  },

  update: (id, updates) => {
    const fields = [];
    const values = [];
    for (const [key, value] of Object.entries(updates)) {
      fields.push(`${key} = ?`);
      values.push(value);
    }
    values.push(id, new Date().toISOString());
    fields.push('updated_at = ?');
    const query = `UPDATE memberships SET ${fields.join(', ')} WHERE id = ?`;
    run(query, values);
  },

  delete: (id) => run('DELETE FROM memberships WHERE id = ?', [id]),

  getStats: () => {
    const total = get('SELECT COUNT(*) as c FROM memberships').c;
    const active = get("SELECT COUNT(*) as c FROM memberships WHERE status = 'active'").c;
    return { total, active };
  },
};

module.exports = Membership;