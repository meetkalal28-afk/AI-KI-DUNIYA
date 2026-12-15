const { all, get, run } = require('../config/db');

const Payment = {
  getAll: ({ user_id, status, limit, offset }) => {
    let query = 'SELECT * FROM payments WHERE 1=1';
    const params = [];

    if (user_id) {
      query += ' AND user_id = ?';
      params.push(user_id);
    }
    if (status) {
      query += ' AND status = ?';
      params.push(status);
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

  getById: (id) => get('SELECT * FROM payments WHERE id = ?', [id]),

  create: (payment) => {
    const id = 'pay-' + Date.now() + '-' + Math.random().toString(36).substr(2, 6);
    run(
      `INSERT INTO payments (id, user_id, membership_id, amount, currency, status, payment_method, transaction_id, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id, payment.user_id, payment.membership_id || null, payment.amount,
        payment.currency || 'USD', payment.status || 'pending',
        payment.payment_method, payment.transaction_id,
        new Date().toISOString(), new Date().toISOString(),
      ]
    );
    return { id, ...payment };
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
    const query = `UPDATE payments SET ${fields.join(', ')} WHERE id = ?`;
    run(query, values);
  },

  delete: (id) => run('DELETE FROM payments WHERE id = ?', [id]),

  getStats: () => {
    const total = get('SELECT COUNT(*) as c FROM payments').c;
    const completed = get("SELECT COUNT(*) as c FROM payments WHERE status = 'completed'").c;
    const pending = get("SELECT COUNT(*) as c FROM payments WHERE status = 'pending'").c;
    const revenue = get("SELECT SUM(CAST(amount AS REAL)) as total FROM payments WHERE status = 'completed'").total || 0;
    return { total, completed, pending, revenue };
  },
};

module.exports = Payment;