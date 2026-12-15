const { all, get, run } = require('../config/db');

const ToolSubmission = {
  getAll: ({ status = 'pending', limit, offset }) => {
    let query = 'SELECT * FROM tool_submissions WHERE status = ?';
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

  getById: (id) => get('SELECT * FROM tool_submissions WHERE id = ?', [id]),

  create: (submission) => {
    const id = 'sub-' + Date.now() + '-' + Math.random().toString(36).substr(2, 6);
    run(
      `INSERT INTO tool_submissions (id, ai_tool_name, official_website, category, description, pricing_type, free_plan, submitter_email, submitter_name, logo_url, features, status, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id, submission.ai_tool_name, submission.official_website, submission.category,
        submission.description, submission.pricing_type || 'freemium',
        submission.free_plan || 'Yes', submission.submitter_email, submission.submitter_name,
        submission.logo_url, submission.features ? JSON.stringify(submission.features) : null,
        submission.status || 'pending',
        new Date().toISOString(), new Date().toISOString(),
      ]
    );
    return { id, ...submission };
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
    const query = `UPDATE tool_submissions SET ${fields.join(', ')} WHERE id = ?`;
    run(query, values);
  },

  delete: (id) => run('DELETE FROM tool_submissions WHERE id = ?', [id]),

  getStats: () => {
    const total = get('SELECT COUNT(*) as c FROM tool_submissions').c;
    const pending = get("SELECT COUNT(*) as c FROM tool_submissions WHERE status = 'pending'").c;
    const approved = get("SELECT COUNT(*) as c FROM tool_submissions WHERE status = 'approved'").c;
    const rejected = get("SELECT COUNT(*) as c FROM tool_submissions WHERE status = 'rejected'").c;
    return { total, pending, approved, rejected };
  },
};

module.exports = ToolSubmission;