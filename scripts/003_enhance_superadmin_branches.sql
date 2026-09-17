-- Enhanced database schema for superadmin and multi-branch management

-- Add company and branch tables
CREATE TABLE IF NOT EXISTS companies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  logo_url TEXT,
  industry TEXT,
  email TEXT,
  phone TEXT,
  address TEXT,
  city TEXT,
  state TEXT,
  postal_code TEXT,
  country TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS branches (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  location TEXT,
  manager_id UUID REFERENCES auth.users(id),
  email TEXT,
  phone TEXT,
  address TEXT,
  city TEXT,
  state TEXT,
  postal_code TEXT,
  country TEXT,
  status TEXT DEFAULT 'active',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Add superadmin and branch fields to users
ALTER TABLE IF EXISTS users ADD COLUMN IF NOT EXISTS is_superadmin BOOLEAN DEFAULT FALSE;
ALTER TABLE IF EXISTS users ADD COLUMN IF NOT EXISTS company_id UUID REFERENCES companies(id);
ALTER TABLE IF EXISTS users ADD COLUMN IF NOT EXISTS branch_id UUID REFERENCES branches(id);
ALTER TABLE IF EXISTS users ADD COLUMN IF NOT EXISTS can_access_all_branches BOOLEAN DEFAULT FALSE;

-- Create comprehensive RLS policies
ALTER TABLE companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE branches ENABLE ROW LEVEL SECURITY;

-- Superadmin can see all companies
CREATE POLICY IF NOT EXISTS "superadmin_see_all_companies" ON companies
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM users WHERE users.id = auth.uid() AND users.is_superadmin = TRUE
    )
  );

-- Regular users see their company
CREATE POLICY IF NOT EXISTS "users_see_own_company" ON companies
  FOR SELECT USING (
    id = (SELECT company_id FROM users WHERE users.id = auth.uid())
  );

-- Superadmin can see all branches
CREATE POLICY IF NOT EXISTS "superadmin_see_all_branches" ON branches
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM users WHERE users.id = auth.uid() AND users.is_superadmin = TRUE
    )
  );

-- Users with all-branch access see all branches in their company
CREATE POLICY IF NOT EXISTS "branch_access_all_branches" ON branches
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM users 
      WHERE users.id = auth.uid() 
      AND users.can_access_all_branches = TRUE 
      AND users.company_id = branches.company_id
    )
  );

-- Regular users see only their branch
CREATE POLICY IF NOT EXISTS "users_see_own_branch" ON branches
  FOR SELECT USING (
    id = (SELECT branch_id FROM users WHERE users.id = auth.uid())
  );
