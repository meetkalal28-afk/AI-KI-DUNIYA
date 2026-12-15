const { all, get, run } = require('../config/db');

const BusinessIdea = {
  getAll: ({ category, status = 'active', limit, offset }) => {
    let query = 'SELECT * FROM business_ideas WHERE status = ?';
    const params = [status];

    if (category) {
      query += ' AND category = ?';
      params.push(category);
    }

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

  getById: (id) => get('SELECT * FROM business_ideas WHERE id = ?', [id]),

  create: (idea) => {
    const id = 'biz-' + Date.now() + '-' + Math.random().toString(36).substr(2, 6);
    run(
      `INSERT INTO business_ideas (id, title, description, what_it_does, skills_required, recommended_tools, how_to_get_started, potential_costs, practical_steps, category, status, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id, idea.title, idea.description, idea.what_it_does,
        idea.skills_required ? JSON.stringify(idea.skills_required) : null,
        idea.recommended_tools ? JSON.stringify(idea.recommended_tools) : null,
        idea.how_to_get_started, idea.potential_costs,
        idea.practical_steps ? JSON.stringify(idea.practical_steps) : null,
        idea.category, idea.status || 'active',
        new Date().toISOString(), new Date().toISOString(),
      ]
    );
    return { id, ...idea };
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
    const query = `UPDATE business_ideas SET ${fields.join(', ')} WHERE id = ?`;
    run(query, values);
  },

  delete: (id) => run('DELETE FROM business_ideas WHERE id = ?', [id]),

  getStats: () => {
    const total = get('SELECT COUNT(*) as c FROM business_ideas').c;
    const active = get("SELECT COUNT(*) as c FROM business_ideas WHERE status = 'active'").c;
    const byCategory = all('SELECT category, COUNT(*) as c FROM business_ideas GROUP BY category');
    return { total, active, byCategory };
  },
};

module.exports = BusinessIdea;