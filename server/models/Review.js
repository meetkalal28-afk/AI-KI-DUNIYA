const { all, get, run } = require('../config/db');

const Review = {
  getAll: ({ ai_tool_id, status = 'approved', limit, offset }) => {
    let query = 'SELECT * FROM reviews WHERE status = ?';
    const params = [status];

    if (ai_tool_id) {
      query += ' AND ai_tool_id = ?';
      params.push(ai_tool_id);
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

  getById: (id) => get('SELECT * FROM reviews WHERE id = ?', [id]),

  getByUserAndTool: (userId, toolId) => get('SELECT * FROM reviews WHERE user_id = ? AND ai_tool_id = ?', [userId, toolId]),

  create: (review) => {
    const id = 'rev-' + Date.now() + '-' + Math.random().toString(36).substr(2, 6);
    run(
      `INSERT INTO reviews (id, ai_tool_id, user_id, rating, title, comment, status, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id, review.ai_tool_id, review.user_id, review.rating,
        review.title, review.comment, review.status || 'pending',
        new Date().toISOString(), new Date().toISOString(),
      ]
    );
    return { id, ...review };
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
    const query = `UPDATE reviews SET ${fields.join(', ')} WHERE id = ?`;
    run(query, values);
  },

  delete: (id) => run('DELETE FROM reviews WHERE id = ?', [id]),

  getStats: (ai_tool_id) => {
    const stats = get(
      `SELECT AVG(rating) as avg_rating, COUNT(*) as review_count FROM reviews WHERE ai_tool_id = ? AND status = 'approved'`,
      [ai_tool_id]
    );
    const byRating = all(
      `SELECT rating, COUNT(*) as c FROM reviews WHERE ai_tool_id = ? AND status = 'approved' GROUP BY rating ORDER BY rating`,
      [ai_tool_id]
    );
    return { ...stats, byRating };
  },
};

module.exports = Review;