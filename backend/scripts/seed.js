import path from 'path';
import { fileURLToPath } from 'url';
import pg from 'pg';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const { Client } = pg;

async function seed() {
  const client = new Client({
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432', 10),
    database: process.env.DB_NAME || 'velora_group',
    user: process.env.DB_USER || 'velora',
    password: process.env.DB_PASSWORD || 'velora_dev_pass',
  });

  try {
    await client.connect();
    console.log('Seeding database...');

    // Organization
    const orgRes = await client.query(`
      INSERT INTO organizations (name, legal_name, website, phone, email, address_line1, city, state, postal_code, country)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
      ON CONFLICT DO NOTHING
      RETURNING id
    `, [
      'VELORA Group',
      'VELORA Group LLC',
      'https://veloragroup.com',
      '+1 (305) 555-0100',
      'info@veloragroup.com',
      '100 Brickell Avenue',
      'Miami',
      'FL',
      '33131',
      'United States',
    ]);

    let orgId = orgRes.rows[0]?.id;
    if (!orgId) {
      const existing = await client.query(`SELECT id FROM organizations WHERE name = 'VELORA Group' LIMIT 1`);
      orgId = existing.rows[0].id;
    }
    console.log('Organization ID:', orgId);

    // Headquarters branch
    await client.query(`
      INSERT INTO branches (organization_id, name, code, address_line1, city, state, postal_code, is_headquarters)
      VALUES ($1, 'Miami Headquarters', 'HQ-MIA', '100 Brickell Avenue', 'Miami', 'FL', '33131', TRUE)
      ON CONFLICT DO NOTHING
    `, [orgId]);

    // System roles
    const roles = [
      { name: 'Super Admin', slug: 'super-admin', is_system: true },
      { name: 'Company Admin', slug: 'company-admin', is_system: true },
      { name: 'Operations Manager', slug: 'operations-manager', is_system: true },
      { name: 'Project Manager', slug: 'project-manager', is_system: true },
      { name: 'Construction Manager', slug: 'construction-manager', is_system: true },
      { name: 'Site Supervisor', slug: 'site-supervisor', is_system: true },
      { name: 'Architect / Engineer', slug: 'architect-engineer', is_system: true },
      { name: 'Quantity Surveyor', slug: 'quantity-surveyor', is_system: true },
      { name: 'Procurement Manager', slug: 'procurement-manager', is_system: true },
      { name: 'Finance Manager', slug: 'finance-manager', is_system: true },
      { name: 'HR Manager', slug: 'hr-manager', is_system: true },
      { name: 'Safety Officer', slug: 'safety-officer', is_system: true },
      { name: 'Warehouse Manager', slug: 'warehouse-manager', is_system: true },
      { name: 'Employee / Worker', slug: 'employee', is_system: true },
      { name: 'Subcontractor', slug: 'subcontractor', is_system: true, is_external: true },
      { name: 'Client', slug: 'client', is_system: true, is_external: true },
      { name: 'Supplier', slug: 'supplier', is_system: true, is_external: true },
    ];

    for (const role of roles) {
      await client.query(`
        INSERT INTO roles (organization_id, name, slug, is_system, is_external)
        VALUES ($1, $2, $3, $4, $5)
        ON CONFLICT (organization_id, slug) DO NOTHING
      `, [orgId, role.name, role.slug, role.is_system, role.is_external || false]);
    }
    console.log('Roles seeded');

    // Super admin user (password: VeloraAdmin2026!)
    const passwordHash = await bcrypt.hash('VeloraAdmin2026!', 12);
    const userRes = await client.query(`
      INSERT INTO users (organization_id, email, password_hash, first_name, last_name, status, email_verified_at)
      VALUES ($1, $2, $3, $4, $5, 'active', NOW())
      ON CONFLICT (email) DO UPDATE SET password_hash = EXCLUDED.password_hash
      RETURNING id
    `, [orgId, 'admin@veloragroup.com', passwordHash, 'System', 'Administrator']);

    const adminId = userRes.rows[0].id;
    const roleRes = await client.query(`SELECT id FROM roles WHERE slug = 'super-admin' AND organization_id = $1`, [orgId]);
    if (roleRes.rows[0]) {
      await client.query(`
        INSERT INTO user_roles (user_id, role_id)
        VALUES ($1, $2)
        ON CONFLICT DO NOTHING
      `, [adminId, roleRes.rows[0].id]);
    }
    console.log('Admin user: admin@veloragroup.com / VeloraAdmin2026!');

    // Website settings
    const settings = [
      { key: 'company', value: { name: 'VELORA Group', tagline: 'Building Excellence Across America', phone: '+1 (305) 555-0100', email: 'info@veloragroup.com', address: '100 Brickell Avenue, Miami, FL 33131' } },
      { key: 'social', value: { linkedin: '', facebook: '', instagram: '', twitter: '', youtube: '' } },
      { key: 'seo', value: { default_title: 'VELORA Group | Premier Construction Company', default_description: 'VELORA Group delivers exceptional residential, commercial, industrial and infrastructure construction across the United States.' } },
      { key: 'homepage', value: { hero_title: 'Building the Future with Precision & Integrity', hero_subtitle: 'National construction excellence from our Florida headquarters', stats: [{ label: 'Projects Completed', value: '—' }, { label: 'Years of Experience', value: '—' }, { label: 'States Served', value: '—' }, { label: 'Team Members', value: '—' }] } },
    ];

    for (const s of settings) {
      await client.query(`
        INSERT INTO website_settings (key, value)
        VALUES ($1, $2)
        ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()
      `, [s.key, JSON.stringify(s.value)]);
    }

    // Services
    const services = [
      { title: 'Residential Construction', slug: 'residential', short_description: 'Custom homes, multi-family developments and residential communities built to the highest standards.', icon: 'Home', sort_order: 1 },
      { title: 'Commercial Construction', slug: 'commercial', short_description: 'Office buildings, retail centers, hospitality and mixed-use commercial developments.', icon: 'Building2', sort_order: 2 },
      { title: 'Industrial Construction', slug: 'industrial', short_description: 'Warehouses, manufacturing facilities, distribution centers and industrial complexes.', icon: 'Factory', sort_order: 3 },
      { title: 'Infrastructure & Civil Engineering', slug: 'infrastructure', short_description: 'Roads, bridges, utilities and large-scale civil infrastructure projects.', icon: 'HardHat', sort_order: 4 },
      { title: 'Government Projects', slug: 'government', short_description: 'Public sector construction meeting rigorous compliance and quality requirements.', icon: 'Landmark', sort_order: 5 },
      { title: 'Renovation & Remodeling', slug: 'renovation', short_description: 'Transformative renovations and remodeling for residential and commercial properties.', icon: 'Paintbrush', sort_order: 6 },
      { title: 'Luxury Construction', slug: 'luxury', short_description: 'Bespoke luxury residences and high-end commercial spaces with premium finishes.', icon: 'Crown', sort_order: 7 },
    ];

    for (const svc of services) {
      await client.query(`
        INSERT INTO website_services (title, slug, short_description, icon, sort_order, is_active)
        VALUES ($1, $2, $3, $4, $5, TRUE)
        ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, short_description = EXCLUDED.short_description
      `, [svc.title, svc.slug, svc.short_description, svc.icon, svc.sort_order]);
    }
    console.log('Services seeded');

    // Sample pages
    const pages = [
      { slug: 'home', title: 'Home', status: 'published', content: { sections: ['hero', 'services', 'projects', 'about', 'cta'] } },
      { slug: 'about', title: 'About VELORA Group', status: 'published', content: { mission: 'To deliver exceptional construction services with integrity, safety and innovation.', vision: 'To be the most trusted construction partner in the United States.' } },
      { slug: 'contact', title: 'Contact Us', status: 'published', content: {} },
      { slug: 'privacy', title: 'Privacy Policy', status: 'published', content: { body: 'Privacy policy content will be finalized by legal counsel.' } },
      { slug: 'terms', title: 'Terms and Conditions', status: 'published', content: { body: 'Terms content will be finalized by legal counsel.' } },
      { slug: 'cookies', title: 'Cookie Policy', status: 'published', content: { body: 'Cookie policy content will be finalized by legal counsel.' } },
    ];

    for (const page of pages) {
      await client.query(`
        INSERT INTO website_pages (slug, title, status, content, published_at)
        VALUES ($1, $2, $3, $4, NOW())
        ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, content = EXCLUDED.content, status = EXCLUDED.status
      `, [page.slug, page.title, page.status, JSON.stringify(page.content)]);
    }
    console.log('Pages seeded');

    // Placeholder projects (no fabricated real projects)
    const projects = [
      { title: 'Sample Residential Community', slug: 'sample-residential-community', category: 'residential', location: 'Florida', status: 'completed', summary: 'Illustrative portfolio entry. Real project data will be added by administrators.', is_featured: true, sort_order: 1 },
      { title: 'Sample Commercial Complex', slug: 'sample-commercial-complex', category: 'commercial', location: 'Florida', status: 'ongoing', summary: 'Illustrative portfolio entry. Real project data will be added by administrators.', is_featured: true, sort_order: 2 },
      { title: 'Sample Infrastructure Project', slug: 'sample-infrastructure', category: 'infrastructure', location: 'United States', status: 'completed', summary: 'Illustrative portfolio entry. Real project data will be added by administrators.', is_featured: false, sort_order: 3 },
    ];

    for (const p of projects) {
      await client.query(`
        INSERT INTO website_projects (title, slug, category, location, status, summary, is_featured, sort_order, status_publish, published_at)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 'published', NOW())
        ON CONFLICT (slug) DO NOTHING
      `, [p.title, p.slug, p.category, p.location, p.status, p.summary, p.is_featured, p.sort_order]);
    }
    console.log('Sample projects seeded (placeholders only)');

    console.log('Seed completed successfully');
  } catch (err) {
    console.error('Seed failed:', err.message);
    process.exit(1);
  } finally {
    await client.end();
  }
}

seed();
