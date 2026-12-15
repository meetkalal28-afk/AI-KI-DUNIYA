const { all, get, run } = require('../config/db');

const SponsoredListing = {
  getAll: ({ status = 'approved', limit, offset }) => {
    let query = 'SELECT * FROM sponsored_listings WHERE status = ?';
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

  getById: (id) => get('SELECT * FROM sponsored_listings WHERE id = ?', [id]),

  create: (listing) => {
    const id = 'spon-' + Date.now() + '-' + Math.random().toString(36).substr(2, 6);
    run(
      `INSERT INTO sponsored_listings (id, company_name, company_email, tool_name, tool_category, tool_description, destination_url, logo_url, campaign_start, campaign_end, payment_status, payment_amount, status, admin_notes, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id, listing.company_name, listing.company_email, listing.tool_name,
        listing.tool_category, listing.tool_description, listing.destination_url,
        listing.logo_url, listing.campaign_start, listing.campaign_end,
        listing.payment_status || 'pending', listing.payment_amount,
        listing.status || 'pending', listing.admin_notes,
        new Date().toISOString(), new Date().toISOString(),
      ]
    );
    return { id, ...listing };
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
    const query = `UPDATE sponsored_listings SET ${fields.join(', ')} WHERE id = ?`;
    run(query, values);
  },

  delete: (id) => run('DELETE FROM sponsored_listings WHERE id = ?', [id]),

  getStats: () => {
    const total = get('SELECT COUNT(*) as c FROM sponsored_listings').c;
    const approved = get("SELECT COUNT(*) as c FROM sponsored_listings WHERE status = 'approved'").c;
    const pending = get("SELECT COUNT(*) as c FROM sponsored_listings WHERE status = 'pending'").c;
    const paid = get("SELECT COUNT(*) as c FROM sponsored_listings WHERE payment_status = 'paid'").c;
    return { total, approved, pending, paid };
  },
};

module.exports = SponsoredListing;