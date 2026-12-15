const { all, get, run } = require('../config/db');

const Article = {
  getAll: ({ category, language, status = 'published', limit, offset, search }) => {
    let query = 'SELECT * FROM articles WHERE status = ?';
    const params = [status];

    if (category) {
      query += ' AND category = ?';
      params.push(category);
    }
    if (language) {
      query += ' AND language = ?';
      params.push(language);
    }
    if (search) {
      query += ` AND (title LIKE ? OR description LIKE ? OR content LIKE ?)`;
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

  getById: (id) => get('SELECT * FROM articles WHERE id = ?', [id]),

  getBySlug: (slug) => get('SELECT * FROM articles WHERE slug = ?', [slug]),

  create: (article) => {
    const id = 'art-' + Date.now() + '-' + Math.random().toString(36).substr(2, 6);
    run(
      `INSERT INTO articles (id, title, slug, description, content, cover_image, category, language, author, read_time, status, related_tools, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id, article.title, article.slug, article.description, article.content,
        article.cover_image, article.category, article.language, article.author,
        article.read_time || 5, article.status || 'draft',
        article.related_tools ? JSON.stringify(article.related_tools) : null,
        new Date().toISOString(), new Date().toISOString(),
      ]
    );
    return { id, ...article };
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
    const query = `UPDATE articles SET ${fields.join(', ')} WHERE id = ?`;
    run(query, values);
  },

  delete: (id) => run('DELETE FROM articles WHERE id = ?', [id]),

  getStats: () => {
    const total = get('SELECT COUNT(*) as c FROM articles').c;
    const published = get("SELECT COUNT(*) as c FROM articles WHERE status = 'published'").c;
    const drafts = get("SELECT COUNT(*) as c FROM articles WHERE status = 'draft'").c;
    const byCategory = all('SELECT category, COUNT(*) as c FROM articles GROUP BY category');
    return { total, published, drafts, byCategory };
  },
};

module.exports = Article;