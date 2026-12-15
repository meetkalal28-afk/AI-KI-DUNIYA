const { all, get, run } = require('../config/db');

const FreelancingOpportunity = {
  getAll: ({ category, status = 'active', limit, offset, search }) => {
    let query = 'SELECT * FROM freelancing_opportunities WHERE status = ?';
    const params = [status];

    if (category) {
      query += ' AND category = ?';
      params.push(category);
    }
    if (search) {
      query += ` AND (title LIKE ? OR description LIKE ? OR required_skills LIKE ?)`;
      const like = `%${search}%`;
      params.push(like, like, like);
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

  getById: (id) => get('SELECT * FROM freelancing_opportunities WHERE id = ?', [id]),

  create: (opp) => {
    const id = 'fre-' + Date.now() + '-' + Math.random().toString(36).substr(2, 6);
    run(
      `INSERT INTO freelancing_opportunities (id, title, description, category, required_skills, application_url, budget_min, budget_max, experience_level, location, job_type, status, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id, opp.title, opp.description, opp.category,
        opp.required_skills ? JSON.stringify(opp.required_skills) : null,
        opp.application_url, opp.budget_min, opp.budget_max,
        opp.experience_level, opp.location, opp.job_type || 'freelance',
        opp.status || 'active',
        new Date().toISOString(), new Date().toISOString(),
      ]
    );
    return { id, ...opp };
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
    const query = `UPDATE freelancing_opportunities SET ${fields.join(', ')} WHERE id = ?`;
    run(query, values);
  },

  delete: (id) => run('DELETE FROM freelancing_opportunities WHERE id = ?', [id]),

  getStats: () => {
    const total = get('SELECT COUNT(*) as c FROM freelancing_opportunities').c;
    const active = get("SELECT COUNT(*) as c FROM freelancing_opportunities WHERE status = 'active'").c;
    const byCategory = all('SELECT category, COUNT(*) as c FROM freelancing_opportunities GROUP BY category');
    return { total, active, byCategory };
  },
};

module.exports = FreelancingOpportunity;