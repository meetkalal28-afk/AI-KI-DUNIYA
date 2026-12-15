const { all, get, run } = require('../config/db');

const AI = {
  getAll: ({ category, featured, trending, limit, offset, search, sort = 'popularity', order = 'DESC' }) => {
    let query = 'SELECT * FROM ai_tools WHERE 1=1';
    const params = [];

    if (category) {
      query += ' AND category = ?';
      params.push(category);
    }
    if (featured !== undefined) {
      query += ' AND featured = ?';
      params.push(featured ? 1 : 0);
    }
    if (trending !== undefined) {
      query += ' AND trending = ?';
      params.push(trending ? 1 : 0);
    }
    if (search) {
      query += ` AND (name LIKE ? OR description LIKE ? OR task_keywords LIKE ? OR tags LIKE ?)`;
      const like = `%${search}%`;
      params.push(like, like, like, like);
    }

    const validSorts = ['name', 'popularity', 'created_at', 'featured', 'trending'];
    const sortField = validSorts.includes(sort) ? sort : 'popularity';
    const sortOrder = order === 'ASC' ? 'ASC' : 'DESC';
    query += ` ORDER BY ${sortField} ${sortOrder}`;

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

  getById: (id) => get('SELECT * FROM ai_tools WHERE id = ?', [id]),

  getBySlug: (slug) => get('SELECT * FROM ai_tools WHERE slug = ?', [slug]),

  searchByTask: (query, limit = 20) => {
    const like = `%${query}%`;
    return all(`
      SELECT * FROM ai_tools 
      WHERE name LIKE ? OR description LIKE ? OR task_keywords LIKE ? OR tags LIKE ? OR category LIKE ?
      ORDER BY 
        CASE 
          WHEN name LIKE ? THEN 1
          WHEN task_keywords LIKE ? THEN 2
          WHEN category LIKE ? THEN 3
          ELSE 4
        END,
        popularity DESC
      LIMIT ?
    `, [like, like, like, like, like, like, like, like, limit]);
  },

  getCategories: () => all('SELECT * FROM categories ORDER BY name ASC'),

  getByCategory: (categorySlug, limit = 20) => {
    return all(`
      SELECT * FROM ai_tools WHERE category = (SELECT name FROM categories WHERE slug = ?) ORDER BY popularity DESC LIMIT ?
    `, [categorySlug, limit]);
  },

  incrementPopularity: (id) => {
    run('UPDATE ai_tools SET popularity = popularity + 1 WHERE id = ?', [id]);
  },

  create: (tool) => {
    const id = 'ai-' + Date.now() + '-' + Math.random().toString(36).substr(2, 6);
    run(`
      INSERT INTO ai_tools (id, name, slug, description, short_description, category, official_url, logo_url, features, best_for, use_cases, pricing_type, free_plan, supported_languages, tags, task_keywords, popularity, featured, trending, verified_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [
      id, tool.name, tool.slug, tool.description, tool.short_description, tool.category,
      tool.official_url, tool.logo_url || null, tool.features, tool.best_for, tool.use_cases,
      tool.pricing_type, tool.free_plan, tool.supported_languages, tool.tags,
      tool.task_keywords, tool.popularity || 0, tool.featured ? 1 : 0, tool.trending ? 1 : 0, tool.verified_at || new Date().toISOString()
    ]);
    return { id, ...tool };
  },

  update: (id, updates) => {
    const fields = [];
    const values = [];
    for (const [key, value] of Object.entries(updates)) {
      fields.push(`${key} = ?`);
      values.push(value);
    }
    values.push(id);
    const query = `UPDATE ai_tools SET ${fields.join(', ')} WHERE id = ?`;
    run(query, values);
  },

  delete: (id) => {
    run('DELETE FROM ai_tools WHERE id = ?', [id]);
  },

  getStats: () => {
    const total = get('SELECT COUNT(*) as count FROM ai_tools').count;
    const byCategory = all('SELECT category, COUNT(*) as count FROM ai_tools GROUP BY category');
    const featured = get('SELECT COUNT(*) as count FROM ai_tools WHERE featured = 1').count;
    const trending = get('SELECT COUNT(*) as count FROM ai_tools WHERE trending = 1').count;
    return { total, byCategory, featured, trending };
  },
};

module.exports = AI;