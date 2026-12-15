const { all, get, run } = require('../config/db');

const AffiliateProgram = {
  getAll: ({ status = 'active', limit, offset, search }) => {
    let query = 'SELECT * FROM affiliate_programs WHERE status = ?';
    const params = [status];

    if (search) {
      query += ` AND (company_name LIKE ? OR description LIKE ?)`;
      const like = `%${search}%`;
      params.push(like, like);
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

  getById: (id) => get('SELECT * FROM affiliate_programs WHERE id = ?', [id]),

  getBySlug: (slug) => get('SELECT * FROM affiliate_programs WHERE company_slug = ?', [slug]),

  create: (program) => {
    const id = 'aff-' + Date.now() + '-' + Math.random().toString(36).substr(2, 6);
    run(
      `INSERT INTO affiliate_programs (id, company_name, company_slug, description, commission_details, eligibility_requirements, cookie_duration, official_application_url, logo_url, status, last_verified_at, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id, program.company_name, program.company_slug, program.description,
        program.commission_details, program.eligibility_requirements, program.cookie_duration,
        program.official_application_url, program.logo_url, program.status || 'pending',
        program.last_verified_at || new Date().toISOString(),
        new Date().toISOString(), new Date().toISOString(),
      ]
    );
    return { id, ...program };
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
    const query = `UPDATE affiliate_programs SET ${fields.join(', ')} WHERE id = ?`;
    run(query, values);
  },

  delete: (id) => run('DELETE FROM affiliate_programs WHERE id = ?', [id]),

  getStats: () => {
    const total = get('SELECT COUNT(*) as c FROM affiliate_programs').c;
    const active = get("SELECT COUNT(*) as c FROM affiliate_programs WHERE status = 'active'").c;
    const pending = get("SELECT COUNT(*) as c FROM affiliate_programs WHERE status = 'pending'").c;
    return { total, active, pending };
  },
};

module.exports = AffiliateProgram;