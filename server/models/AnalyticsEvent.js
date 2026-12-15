const { all, get, run } = require('../config/db');

const AnalyticsEvent = {
  create: (event) => {
    const id = 'ana-' + Date.now() + '-' + Math.random().toString(36).substr(2, 6);
    run(
      `INSERT INTO analytics_events (id, event_type, event_name, user_id, ai_tool_id, page_url, referrer, metadata, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id, event.event_type, event.event_name, event.user_id || null,
        event.ai_tool_id || null, event.page_url, event.referrer,
        event.metadata ? JSON.stringify(event.metadata) : null,
        new Date().toISOString(),
      ]
    );
    return { id, ...event };
  },

  getAll: ({ event_type, limit, offset }) => {
    let query = 'SELECT * FROM analytics_events WHERE 1=1';
    const params = [];

    if (event_type) {
      query += ' AND event_type = ?';
      params.push(event_type);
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

  getStats: () => {
    const total = get('SELECT COUNT(*) as c FROM analytics_events').c;
    const today = get("SELECT COUNT(*) as c FROM analytics_events WHERE DATE(created_at) = DATE('now')").c;
    const byType = all('SELECT event_type, COUNT(*) as c FROM analytics_events GROUP BY event_type ORDER BY c DESC LIMIT 10');
    return { total, today, byType };
  },
};

module.exports = AnalyticsEvent;