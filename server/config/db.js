const SQL = require('sql.js');
const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '../database/ai_kiduniya.db');
const migrationPath = path.join(__dirname, '../database/migrations');

let db = null;

function initDb() {
  return SQL().then((SQL) => {
    const isNew = !fs.existsSync(dbPath);
    db = new SQL.Database();

    if (isNew) {
      // Fresh database - load base schema
      const schema = fs.readFileSync(path.join(__dirname, '../database/schema.sql'), 'utf8');
      db.run(schema);
      // Run all migrations
      runAllMigrations();
      fs.writeFileSync(dbPath, Buffer.from(db.export()));
    } else {
      // Existing database - load and run pending migrations
      const filebuffer = fs.readFileSync(dbPath);
      db = new SQL.Database(filebuffer);
      runAllMigrations();
      fs.writeFileSync(dbPath, Buffer.from(db.export()));
    }
    return db;
  });
}

function getDb() {
  if (!db) throw new Error('Database not initialized. Call initDb() first.');
  return db;
}

// Convenience wrappers around sql.js
function all(sql, params = []) {
  const stmt = getDb().prepare(sql);
  const rows = [];
  stmt.bind(params);
  while (stmt.step()) {
    rows.push(stmt.getAsObject());
  }
  stmt.free();
  return rows;
}

function get(sql, params = []) {
  const stmt = getDb().prepare(sql);
  stmt.bind(params);
  let row = null;
  if (stmt.step()) {
    row = stmt.getAsObject();
  }
  stmt.free();
  return row;
}

function run(sql, params = []) {
  const stmt = getDb().prepare(sql);
  const result = stmt.run(params);
  stmt.free();
  return result;
}

function saveDb() {
  if (db) {
    fs.writeFileSync(dbPath, Buffer.from(db.export()));
  }
}

// Migration system
function runAllMigrations() {
  // Ensure migration tracking table exists
  try {
    db.run(`
      CREATE TABLE IF NOT EXISTS schema_migrations (
        id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
        name TEXT NOT NULL UNIQUE,
        run_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);
  } catch (e) {
    // Table may already exist
  }

  // Get list of already-run migrations
  const runMigrations = all('SELECT name FROM schema_migrations').map((r) => r.name);

  // Define all migrations
  const migrations = [
    {
      name: '001_add_learning_earning_tables',
      up: `
        -- Articles table for Learn AI hub
        CREATE TABLE IF NOT EXISTS articles (
          id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
          title TEXT NOT NULL,
          slug TEXT UNIQUE NOT NULL,
          description TEXT,
          content TEXT,
          cover_image TEXT,
          category TEXT NOT NULL,
          language TEXT DEFAULT 'en' CHECK (language IN ('en', 'hi')),
          author TEXT NOT NULL,
          read_time INTEGER DEFAULT 5,
          status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
          related_tools TEXT, -- JSON array of ai_tool IDs
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );

        -- Affiliate programs table
        CREATE TABLE IF NOT EXISTS affiliate_programs (
          id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
          company_name TEXT NOT NULL,
          company_slug TEXT UNIQUE NOT NULL,
          description TEXT,
          commission_details TEXT,
          eligibility_requirements TEXT,
          cookie_duration TEXT,
          official_application_url TEXT NOT NULL,
          logo_url TEXT,
          status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'active', 'inactive', 'rejected')),
          last_verified_at DATETIME,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );

        -- Affiliate clicks tracking
        CREATE TABLE IF NOT EXISTS affiliate_clicks (
          id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
          affiliate_program_id TEXT NOT NULL,
          user_id TEXT,
          clicked_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (affiliate_program_id) REFERENCES affiliate_programs(id) ON DELETE CASCADE,
          FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
        );

        -- Freelancing opportunities
        CREATE TABLE IF NOT EXISTS freelancing_opportunities (
          id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
          title TEXT NOT NULL,
          description TEXT,
          category TEXT NOT NULL,
          required_skills TEXT, -- JSON array
          application_url TEXT,
          budget_min TEXT,
          budget_max TEXT,
          experience_level TEXT,
          location TEXT,
          job_type TEXT DEFAULT 'freelance' CHECK (job_type IN ('freelance', 'contract', 'full-time', 'part-time')),
          status TEXT DEFAULT 'active' CHECK (status IN ('active', 'filled', 'inactive')),
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );

        -- Business ideas
        CREATE TABLE IF NOT EXISTS business_ideas (
          id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
          title TEXT NOT NULL,
          description TEXT,
          what_it_does TEXT,
          skills_required TEXT, -- JSON array
          recommended_tools TEXT, -- JSON array of ai_tool IDs
          how_to_get_started TEXT,
          potential_costs TEXT,
          practical_steps TEXT, -- JSON array
          category TEXT NOT NULL,
          status TEXT DEFAULT 'active' CHECK (status IN ('active', 'inactive')),
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );

        -- Tool submissions (user-submitted AI tools)
        CREATE TABLE IF NOT EXISTS tool_submissions (
          id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
          ai_tool_name TEXT NOT NULL,
          official_website TEXT NOT NULL,
          category TEXT NOT NULL,
          description TEXT,
          pricing_type TEXT DEFAULT 'freemium' CHECK (pricing_type IN ('free', 'freemium', 'paid')),
          submitter_email TEXT NOT NULL,
          submitter_name TEXT,
          logo_url TEXT,
          features TEXT, -- JSON array
          status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'under_review', 'approved', 'rejected')),
          admin_notes TEXT,
          reviewed_by TEXT,
          reviewed_at DATETIME,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (reviewed_by) REFERENCES users(id) ON DELETE SET NULL
        );

        -- Reviews and ratings
        CREATE TABLE IF NOT EXISTS reviews (
          id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
          ai_tool_id TEXT NOT NULL,
          user_id TEXT NOT NULL,
          rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
          title TEXT,
          comment TEXT,
          status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'reported')),
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (ai_tool_id) REFERENCES ai_tools(id) ON DELETE CASCADE,
          FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
          UNIQUE(ai_tool_id, user_id)
        );

        -- Sponsored listings
        CREATE TABLE IF NOT EXISTS sponsored_listings (
          id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
          company_name TEXT NOT NULL,
          company_email TEXT NOT NULL,
          tool_name TEXT NOT NULL,
          tool_category TEXT NOT NULL,
          tool_description TEXT,
          destination_url TEXT NOT NULL,
          logo_url TEXT,
          campaign_start DATE,
          campaign_end DATE,
          payment_status TEXT DEFAULT 'pending' CHECK (payment_status IN ('pending', 'paid', 'failed', 'refunded')),
          payment_amount TEXT,
          status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'expired')),
          admin_notes TEXT,
          reviewed_by TEXT,
          reviewed_at DATETIME,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (reviewed_by) REFERENCES users(id) ON DELETE SET NULL
        );

        -- Membership plans
        CREATE TABLE IF NOT EXISTS memberships (
          id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
          name TEXT NOT NULL,
          slug TEXT UNIQUE NOT NULL,
          description TEXT,
          price_monthly TEXT,
          price_yearly TEXT,
          features TEXT, -- JSON array
          status TEXT DEFAULT 'active' CHECK (status IN ('active', 'inactive')),
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );

        -- Payments
        CREATE TABLE IF NOT EXISTS payments (
          id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
          user_id TEXT NOT NULL,
          membership_id TEXT,
          amount TEXT NOT NULL,
          currency TEXT DEFAULT 'USD',
          status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'failed', 'refunded')),
          payment_method TEXT,
          transaction_id TEXT,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
          FOREIGN KEY (membership_id) REFERENCES memberships(id) ON DELETE SET NULL
        );

        -- Analytics events
        CREATE TABLE IF NOT EXISTS analytics_events (
          id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
          event_type TEXT NOT NULL,
          event_name TEXT NOT NULL,
          user_id TEXT,
          ai_tool_id TEXT,
          page_url TEXT,
          referrer TEXT,
          metadata TEXT, -- JSON
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
          FOREIGN KEY (ai_tool_id) REFERENCES ai_tools(id) ON DELETE SET NULL
        );

        -- Indexes for new tables
        CREATE INDEX IF NOT EXISTS idx_articles_category ON articles(category);
        CREATE INDEX IF NOT EXISTS idx_articles_status ON articles(status);
        CREATE INDEX IF NOT EXISTS idx_articles_slug ON articles(slug);
        CREATE INDEX IF NOT EXISTS idx_affiliate_programs_status ON affiliate_programs(status);
        CREATE INDEX IF NOT EXISTS idx_affiliate_clicks_program ON affiliate_clicks(affiliate_program_id);
        CREATE INDEX IF NOT EXISTS idx_affiliate_clicks_user ON affiliate_clicks(user_id);
        CREATE INDEX IF NOT EXISTS idx_freelancing_category ON freelancing_opportunities(category);
        CREATE INDEX IF NOT EXISTS idx_freelancing_status ON freelancing_opportunities(status);
        CREATE INDEX IF NOT EXISTS idx_business_ideas_category ON business_ideas(category);
        CREATE INDEX IF NOT EXISTS idx_tool_submissions_status ON tool_submissions(status);
        CREATE INDEX IF NOT EXISTS idx_reviews_tool ON reviews(ai_tool_id);
        CREATE INDEX IF NOT EXISTS idx_reviews_user ON reviews(user_id);
        CREATE INDEX IF NOT EXISTS idx_reviews_status ON reviews(status);
        CREATE INDEX IF NOT EXISTS idx_sponsored_listings_status ON sponsored_listings(status);
        CREATE INDEX IF NOT EXISTS idx_payments_user ON payments(user_id);
        CREATE INDEX IF NOT EXISTS idx_analytics_event_type ON analytics_events(event_type);
        CREATE INDEX IF NOT EXISTS idx_analytics_created_at ON analytics_events(created_at);
      `,
    },
  ];

  // Run pending migrations
  for (const migration of migrations) {
    if (!runMigrations.includes(migration.name)) {
      try {
        db.run(migration.up);
        db.run('INSERT INTO schema_migrations (name) VALUES (?)', [migration.name]);
        console.log(`✅ Migration ran: ${migration.name}`);
      } catch (e) {
        console.error(`❌ Migration failed: ${migration.name}`, e.message);
      }
    }
  }
}

module.exports = { initDb, getDb, saveDb, all, get, run };