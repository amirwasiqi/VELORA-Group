import path from 'path';
import { fileURLToPath } from 'url';
import pg from 'pg';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const { Client } = pg;

// High-quality construction images (Unsplash - free to use)
const IMAGES = {
  residential: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80',
  commercial: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
  industrial: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&q=80',
  infrastructure: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1200&q=80',
  luxury: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80',
  renovation: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80',
  hero: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1600&q=80',
  team1: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80',
  team2: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
  site: 'https://images.unsplash.com/photo-1590496793907-0d7a1981812f?w=1200&q=80',
};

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
      'VELORA Group', 'VELORA Group LLC', 'https://veloragroup.com',
      '+1 (305) 555-0100', 'info@veloragroup.com',
      '100 Brickell Avenue', 'Miami', 'FL', '33131', 'United States',
    ]);

    let orgId = orgRes.rows[0]?.id;
    if (!orgId) {
      const existing = await client.query(`SELECT id FROM organizations WHERE name = 'VELORA Group' LIMIT 1`);
      orgId = existing.rows[0].id;
    }
    console.log('Organization ID:', orgId);

    // Headquarters
    await client.query(`
      INSERT INTO branches (organization_id, name, code, address_line1, city, state, postal_code, is_headquarters)
      VALUES ($1, 'Miami Headquarters', 'HQ-MIA', '100 Brickell Avenue', 'Miami', 'FL', '33131', TRUE)
      ON CONFLICT DO NOTHING
    `, [orgId]);

    // Roles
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

    // Admin user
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
        INSERT INTO user_roles (user_id, role_id) VALUES ($1, $2) ON CONFLICT DO NOTHING
      `, [adminId, roleRes.rows[0].id]);
    }
    console.log('Admin user: admin@veloragroup.com / VeloraAdmin2026!');

    // Website settings
    const settings = [
      { key: 'company', value: { name: 'VELORA Group', tagline: 'Building Excellence Across America', phone: '+1 (305) 555-0100', email: 'info@veloragroup.com', address: '100 Brickell Avenue, Miami, FL 33131' } },
      { key: 'social', value: { linkedin: '', facebook: '', instagram: '', twitter: '', youtube: '' } },
      { key: 'seo', value: { default_title: 'VELORA Group | Premier Construction Company', default_description: 'VELORA Group delivers exceptional residential, commercial, industrial and infrastructure construction across the United States.' } },
      { key: 'homepage', value: { hero_title: 'Building the Future with Precision & Integrity', hero_subtitle: 'National construction excellence from our Florida headquarters', hero_image: IMAGES.hero, stats: [{ label: 'Projects Completed', value: '—' }, { label: 'Years of Experience', value: '—' }, { label: 'States Served', value: '—' }, { label: 'Team Members', value: '—' }] } },
    ];

    for (const s of settings) {
      await client.query(`
        INSERT INTO website_settings (key, value) VALUES ($1, $2)
        ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()
      `, [s.key, JSON.stringify(s.value)]);
    }

    // Services with images
    const services = [
      { title: 'Residential Construction', slug: 'residential', short_description: 'Custom homes, multi-family developments and residential communities built to the highest standards.', icon: 'Home', cover_image: IMAGES.residential, sort_order: 1 },
      { title: 'Commercial Construction', slug: 'commercial', short_description: 'Office buildings, retail centers, hospitality and mixed-use commercial developments.', icon: 'Building2', cover_image: IMAGES.commercial, sort_order: 2 },
      { title: 'Industrial Construction', slug: 'industrial', short_description: 'Warehouses, manufacturing facilities, distribution centers and industrial complexes.', icon: 'Factory', cover_image: IMAGES.industrial, sort_order: 3 },
      { title: 'Infrastructure & Civil Engineering', slug: 'infrastructure', short_description: 'Roads, bridges, utilities and large-scale civil infrastructure projects.', icon: 'HardHat', cover_image: IMAGES.infrastructure, sort_order: 4 },
      { title: 'Government Projects', slug: 'government', short_description: 'Public sector construction meeting rigorous compliance and quality requirements.', icon: 'Landmark', cover_image: IMAGES.infrastructure, sort_order: 5 },
      { title: 'Renovation & Remodeling', slug: 'renovation', short_description: 'Transformative renovations and remodeling for residential and commercial properties.', icon: 'Paintbrush', cover_image: IMAGES.renovation, sort_order: 6 },
      { title: 'Luxury Construction', slug: 'luxury', short_description: 'Bespoke luxury residences and high-end commercial spaces with premium finishes.', icon: 'Crown', cover_image: IMAGES.luxury, sort_order: 7 },
    ];

    for (const svc of services) {
      await client.query(`
        INSERT INTO website_services (title, slug, short_description, icon, cover_image, sort_order, is_active)
        VALUES ($1, $2, $3, $4, $5, $6, TRUE)
        ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, short_description = EXCLUDED.short_description, cover_image = EXCLUDED.cover_image
      `, [svc.title, svc.slug, svc.short_description, svc.icon, svc.cover_image, svc.sort_order]);
    }
    console.log('Services seeded with images');

    // Website portfolio projects (public) with real images
    const websiteProjects = [
      { title: 'Coastal Residence', slug: 'coastal-residence', category: 'residential', location: 'Florida', status: 'completed', summary: 'Illustrative portfolio entry showcasing residential craftsmanship. Real project data will be added by administrators.', cover_image: IMAGES.residential, is_featured: true, sort_order: 1 },
      { title: 'Downtown Commercial Tower', slug: 'downtown-commercial-tower', category: 'commercial', location: 'Florida', status: 'ongoing', summary: 'Illustrative portfolio entry for commercial construction. Real project data will be added by administrators.', cover_image: IMAGES.commercial, is_featured: true, sort_order: 2 },
      { title: 'Regional Logistics Hub', slug: 'regional-logistics-hub', category: 'industrial', location: 'United States', status: 'completed', summary: 'Illustrative portfolio entry for industrial facilities. Real project data will be added by administrators.', cover_image: IMAGES.industrial, is_featured: true, sort_order: 3 },
      { title: 'Civil Infrastructure Corridor', slug: 'civil-infrastructure-corridor', category: 'infrastructure', location: 'United States', status: 'ongoing', summary: 'Illustrative portfolio entry for civil works. Real project data will be added by administrators.', cover_image: IMAGES.infrastructure, is_featured: false, sort_order: 4 },
      { title: 'Luxury Estate', slug: 'luxury-estate', category: 'luxury', location: 'Florida', status: 'completed', summary: 'Illustrative portfolio entry for luxury residential work. Real project data will be added by administrators.', cover_image: IMAGES.luxury, is_featured: true, sort_order: 5 },
    ];

    for (const p of websiteProjects) {
      await client.query(`
        INSERT INTO website_projects (title, slug, category, location, status, summary, cover_image, is_featured, sort_order, status_publish, published_at)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, 'published', NOW())
        ON CONFLICT (slug) DO UPDATE SET cover_image = EXCLUDED.cover_image, summary = EXCLUDED.summary, is_featured = EXCLUDED.is_featured
      `, [p.title, p.slug, p.category, p.location, p.status, p.summary, p.cover_image, p.is_featured, p.sort_order]);
    }
    console.log('Website projects seeded with real images');

    // Pages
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

    // Team (illustrative)
    await client.query(`
      INSERT INTO website_team (full_name, title, bio, photo_url, is_leadership, sort_order, is_active)
      VALUES 
        ('Alex Rivera', 'Chief Executive Officer', 'Leadership placeholder. Real team profiles will be added by administrators.', $1, TRUE, 1, TRUE),
        ('Jordan Lee', 'Director of Operations', 'Leadership placeholder. Real team profiles will be added by administrators.', $2, TRUE, 2, TRUE)
      ON CONFLICT DO NOTHING
    `, [IMAGES.team1, IMAGES.team2]);

    // Internal sample projects (Phase 4) for the management system
    const projRes = await client.query(`
      INSERT INTO projects (
        organization_id, code, name, description, status, project_type,
        city, state, start_date, planned_end_date, budget, client_name,
        project_manager_id, cover_image, created_by
      ) VALUES 
        ($1, 'PRJ-001', 'Bayview Residences', 'Sample active residential project for demonstration.', 'active', 'residential',
         'Miami', 'FL', '2025-06-01', '2026-12-31', 12500000, 'Bayview Development LLC', $2, $3, $2),
        ($1, 'PRJ-002', 'Harbor Office Complex', 'Sample commercial project currently in planning.', 'planning', 'commercial',
         'Fort Lauderdale', 'FL', '2026-03-01', '2027-09-30', 28000000, 'Harbor Holdings', $2, $4, $2)
      ON CONFLICT DO NOTHING
      RETURNING id, name
    `, [orgId, adminId, IMAGES.residential, IMAGES.commercial]);

    for (const proj of projRes.rows) {
      // Sites
      await client.query(`
        INSERT INTO construction_sites (project_id, name, code, city, state)
        VALUES ($1, 'Main Site', 'SITE-A', 'Miami', 'FL')
        ON CONFLICT DO NOTHING
      `, [proj.id]);

      // Tasks
      await client.query(`
        INSERT INTO tasks (project_id, title, status, priority, due_date, created_by)
        VALUES 
          ($1, 'Site mobilization', 'done', 'high', CURRENT_DATE - 30, $2),
          ($1, 'Foundation work', 'in_progress', 'high', CURRENT_DATE + 14, $2),
          ($1, 'Structural framing', 'todo', 'medium', CURRENT_DATE + 45, $2),
          ($1, 'MEP rough-in', 'todo', 'medium', CURRENT_DATE + 60, $2)
        ON CONFLICT DO NOTHING
      `, [proj.id, adminId]);

      // Milestones
      await client.query(`
        INSERT INTO milestones (project_id, name, due_date, status)
        VALUES 
          ($1, 'Foundation complete', CURRENT_DATE + 20, 'pending'),
          ($1, 'Structure topped out', CURRENT_DATE + 90, 'pending'),
          ($1, 'Substantial completion', CURRENT_DATE + 180, 'pending')
        ON CONFLICT DO NOTHING
      `, [proj.id]);

      // Member
      await client.query(`
        INSERT INTO project_members (project_id, user_id, role_label)
        VALUES ($1, $2, 'Project Manager')
        ON CONFLICT DO NOTHING
      `, [proj.id, adminId]);
    }
    console.log('Internal sample projects + tasks + milestones seeded');

    // Departments
    await client.query(`
      INSERT INTO departments (organization_id, name, code)
      VALUES 
        ($1, 'Operations', 'OPS'),
        ($1, 'Finance', 'FIN'),
        ($1, 'Human Resources', 'HR'),
        ($1, 'Field Operations', 'FIELD')
      ON CONFLICT DO NOTHING
    `, [orgId]);
    console.log('Departments seeded');

    // Sample employees
    await client.query(`
      INSERT INTO employees (organization_id, user_id, employee_number, first_name, last_name, email, position_title, employment_type, hire_date, status, pay_type, pay_rate)
      VALUES 
        ($1, $2, 'EMP-001', 'System', 'Administrator', 'admin@veloragroup.com', 'Platform Administrator', 'full_time', '2024-01-15', 'active', 'salary', 120000),
        ($1, NULL, 'EMP-002', 'Maria', 'Gonzalez', 'maria.g@veloragroup.com', 'Site Supervisor', 'full_time', '2024-03-01', 'active', 'hourly', 38.50),
        ($1, NULL, 'EMP-003', 'James', 'Okoye', 'james.o@veloragroup.com', 'Project Engineer', 'full_time', '2024-06-10', 'active', 'salary', 95000)
      ON CONFLICT DO NOTHING
    `, [orgId, adminId]);
    console.log('Employees seeded');

    const firstProj = await client.query(`SELECT id FROM projects WHERE organization_id = $1 LIMIT 1`, [orgId]);
    const projectId = firstProj.rows[0]?.id || null;

    await client.query(`
      INSERT INTO invoices (organization_id, project_id, invoice_number, client_name, client_email, status, issue_date, due_date, subtotal, tax_amount, total, amount_paid, billing_method, created_by)
      VALUES 
        ($1, $2, 'INV-2026-001', 'Bayview Development LLC', 'billing@bayview.example', 'sent', CURRENT_DATE - 10, CURRENT_DATE + 20, 85000, 5950, 90950, 0, 'progress', $3),
        ($1, $2, 'INV-2026-002', 'Harbor Holdings', 'ap@harbor.example', 'paid', CURRENT_DATE - 40, CURRENT_DATE - 10, 42000, 2940, 44940, 44940, 'milestone', $3)
      ON CONFLICT DO NOTHING
    `, [orgId, projectId, adminId]);

    await client.query(`
      INSERT INTO expenses (organization_id, project_id, category, description, amount, expense_date, status, submitted_by)
      VALUES 
        ($1, $2, 'Materials', 'Concrete delivery - Phase 1', 12500, CURRENT_DATE - 5, 'approved', $3),
        ($1, $2, 'Equipment', 'Excavator rental - 1 week', 3800, CURRENT_DATE - 3, 'pending', $3)
      ON CONFLICT DO NOTHING
    `, [orgId, projectId, adminId]);

    if (projectId) {
      await client.query(`
        INSERT INTO project_budgets (project_id, category, budgeted_amount, actual_amount)
        VALUES 
          ($1, 'Labor', 450000, 125000),
          ($1, 'Materials', 320000, 98000),
          ($1, 'Equipment', 85000, 22000),
          ($1, 'Subcontractors', 210000, 45000)
        ON CONFLICT (project_id, category) DO NOTHING
      `, [projectId]);
    }

    await client.query(`
      INSERT INTO subcontractors (organization_id, company_name, contact_name, email, phone, status, trades)
      VALUES ($1, 'Precision Electrical LLC', 'Carlos Mendez', 'carlos@precisionelec.example', '+1 305 555 0199', 'active', ARRAY['electrical'])
      ON CONFLICT DO NOTHING
    `, [orgId]);

    console.log('Finance + HR sample data seeded');
    console.log('Seed completed successfully');
  } catch (err) {
    console.error('Seed failed:', err.message);
    process.exit(1);
  } finally {
    await client.end();
  }
}

seed();
