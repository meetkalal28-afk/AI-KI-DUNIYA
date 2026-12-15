const { all, get, run } = require('../config/db');

const AffiliateClick = {
  create: (click) => {
    const id = 'ac-' + Date.now() + '-' + Math.random().toString(36).substr(2, 6);
    run(
      `INSERT INTO affiliate_clicks (id, affiliate_program_id, user_id, clicked_at)
       VALUES (?, ?, ?, ?)`,
      [id, click.affiliate_program_id, click.user_id || null, new Date().toISOString()]
    );
    return { id, ...click };
  },

  getByProgram: (programId, limit = 100) => {
    return all(
      'SELECT * FROM affiliate_clicks WHERE affiliate_program_id = ? ORDER BY clicked_at DESC LIMIT ?',
      [programId, limit]
    );
  },

  getStats: () => {
    const total = get('SELECT COUNT(*) as c FROM affiliate_clicks').c;
    const today = get("SELECT COUNT(*) as c FROM affiliate_clicks WHERE DATE(clicked_at) = DATE('now')").c;
    const byProgram = all(
      'SELECT affiliate_program_id, COUNT(*) as c FROM affiliate_clicks GROUP BY affiliate_program_id ORDER BY c DESC LIMIT 10'
    );
    return { total, today, byProgram };
  },
};

module.exports = AffiliateClick;