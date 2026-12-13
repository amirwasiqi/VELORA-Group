import { query } from '../../../config/database.js';

export async function getSettings(key = null) {
  if (key) {
    const result = await query('SELECT key, value FROM website_settings WHERE key = $1', [key]);
    return result.rows[0] || null;
  }
  const result = await query('SELECT key, value FROM website_settings');
  const settings = {};
  for (const row of result.rows) {
    settings[row.key] = row.value;
  }
  return settings;
}

export async function getPublishedPage(slug) {
  const result = await query(
    `SELECT id, slug, title, meta_title, meta_description, meta_keywords, og_image, content, published_at
     FROM website_pages WHERE slug = $1 AND status = 'published'`,
    [slug]
  );
  return result.rows[0] || null;
}

export async function getServices() {
  const result = await query(
    `SELECT id, title, slug, short_description, description, icon, cover_image, features, sort_order
     FROM website_services WHERE is_active = TRUE ORDER BY sort_order ASC`
  );
  return result.rows;
}

export async function getServiceBySlug(slug) {
  const result = await query(
    `SELECT id, title, slug, short_description, description, icon, cover_image, features
     FROM website_services WHERE slug = $1 AND is_active = TRUE`,
    [slug]
  );
  return result.rows[0] || null;
}

export async function getFeaturedProjects(limit = 6) {
  const result = await query(
    `SELECT id, title, slug, summary, category, location, status, cover_image, is_featured, stats
     FROM website_projects
     WHERE status_publish = 'published' AND is_featured = TRUE
     ORDER BY sort_order ASC
     LIMIT $1`,
    [limit]
  );
  return result.rows;
}

export async function getProjects({ category, status, search, page = 1, limit = 12 } = {}) {
  const conditions = [`status_publish = 'published'`];
  const params = [];
  let idx = 1;

  if (category) {
    conditions.push(`category = $${idx++}`);
    params.push(category);
  }
  if (status) {
    conditions.push(`status = $${idx++}`);
    params.push(status);
  }
  if (search) {
    conditions.push(`(title ILIKE $${idx} OR summary ILIKE $${idx} OR location ILIKE $${idx})`);
    params.push(`%${search}%`);
    idx++;
  }

  const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
  const offset = (page - 1) * limit;

  const countRes = await query(`SELECT COUNT(*)::int AS total FROM website_projects ${where}`, params);
  const dataRes = await query(
    `SELECT id, title, slug, summary, category, location, status, cover_image, is_featured, stats, completion_date
     FROM website_projects ${where}
     ORDER BY sort_order ASC, published_at DESC
     LIMIT $${idx} OFFSET $${idx + 1}`,
    [...params, limit, offset]
  );

  return {
    data: dataRes.rows,
    pagination: {
      page,
      limit,
      total: countRes.rows[0].total,
      totalPages: Math.ceil(countRes.rows[0].total / limit),
    },
  };
}

export async function getProjectBySlug(slug) {
  const result = await query(
    `SELECT * FROM website_projects WHERE slug = $1 AND status_publish = 'published'`,
    [slug]
  );
  return result.rows[0] || null;
}

export async function getTeam({ leadershipOnly = false } = {}) {
  let sql = `SELECT id, full_name, title, bio, photo_url, linkedin_url, is_leadership
             FROM website_team WHERE is_active = TRUE`;
  if (leadershipOnly) {
    sql += ` AND is_leadership = TRUE`;
  }
  sql += ` ORDER BY sort_order ASC`;
  const result = await query(sql);
  return result.rows;
}

export async function getArticles({ page = 1, limit = 10 } = {}) {
  const offset = (page - 1) * limit;
  const countRes = await query(
    `SELECT COUNT(*)::int AS total FROM website_articles WHERE status = 'published'`
  );
  const dataRes = await query(
    `SELECT id, title, slug, excerpt, cover_image, author_name, category, tags, published_at
     FROM website_articles WHERE status = 'published'
     ORDER BY published_at DESC
     LIMIT $1 OFFSET $2`,
    [limit, offset]
  );
  return {
    data: dataRes.rows,
    pagination: {
      page,
      limit,
      total: countRes.rows[0].total,
      totalPages: Math.ceil(countRes.rows[0].total / limit),
    },
  };
}

export async function getArticleBySlug(slug) {
  const result = await query(
    `SELECT * FROM website_articles WHERE slug = $1 AND status = 'published'`,
    [slug]
  );
  return result.rows[0] || null;
}

export async function createLead(data) {
  const result = await query(
    `INSERT INTO website_leads (form_type, full_name, email, phone, company, message, payload, ip_address, user_agent)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
     RETURNING id, form_type, created_at`,
    [
      data.form_type,
      data.full_name,
      data.email,
      data.phone || null,
      data.company || null,
      data.message || null,
      JSON.stringify(data.payload || {}),
      data.ip_address || null,
      data.user_agent || null,
    ]
  );
  return result.rows[0];
}
