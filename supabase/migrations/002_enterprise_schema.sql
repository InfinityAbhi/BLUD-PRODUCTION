-- Enterprise foundation for universities, companies, templates, and proctored hiring flows.
CREATE EXTENSION IF NOT EXISTS pgcrypto;

ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS platform_role TEXT NOT NULL DEFAULT 'user'
  CHECK (platform_role IN ('owner', 'super_admin', 'managing_admin', 'user'));

CREATE TABLE IF NOT EXISTS public.organizations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  kind TEXT NOT NULL CHECK (kind IN ('university', 'company')),
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'active', 'paused', 'archived')),
  subscription_tier TEXT NOT NULL DEFAULT 'enterprise',
  primary_domain TEXT,
  settings JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.organization_domains (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  organization_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE NOT NULL,
  domain TEXT NOT NULL,
  verification_status TEXT NOT NULL DEFAULT 'pending'
    CHECK (verification_status IN ('pending', 'verified', 'rejected')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (organization_id, domain)
);

CREATE TABLE IF NOT EXISTS public.organization_memberships (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  organization_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  role TEXT NOT NULL CHECK (
    role IN ('university_admin', 'company_admin', 'mentor', 'recruiter', 'student', 'candidate')
  ),
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('invited', 'active', 'suspended', 'removed')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (organization_id, user_id)
);

CREATE TABLE IF NOT EXISTS public.university_resume_templates (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  organization_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'active', 'archived')),
  template_config JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.student_resume_generations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  organization_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE NOT NULL,
  template_id UUID REFERENCES public.university_resume_templates(id) ON DELETE SET NULL,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  source_resume_text TEXT NOT NULL DEFAULT '',
  generated_resume_data JSONB NOT NULL DEFAULT '{}'::jsonb,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'ready', 'exported', 'archived')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.company_job_programs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  organization_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  role TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  roadmap_requirements JSONB NOT NULL DEFAULT '{}'::jsonb,
  exam_threshold NUMERIC(5, 2) NOT NULL DEFAULT 90.00,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'active', 'paused', 'closed')),
  created_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.proctored_exams (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  job_program_id UUID REFERENCES public.company_job_programs(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  duration_minutes INTEGER NOT NULL DEFAULT 60,
  passing_score NUMERIC(5, 2) NOT NULL DEFAULT 90.00,
  proctoring_rules JSONB NOT NULL DEFAULT '{}'::jsonb,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'active', 'paused', 'archived')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.exam_attempts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  exam_id UUID REFERENCES public.proctored_exams(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  status TEXT NOT NULL DEFAULT 'not_started'
    CHECK (status IN ('not_started', 'in_progress', 'submitted', 'passed', 'failed', 'flagged')),
  score NUMERIC(5, 2),
  integrity_flags JSONB NOT NULL DEFAULT '[]'::jsonb,
  started_at TIMESTAMPTZ,
  submitted_at TIMESTAMPTZ,
  reviewed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.job_applications (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  job_program_id UUID REFERENCES public.company_job_programs(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  exam_attempt_id UUID REFERENCES public.exam_attempts(id) ON DELETE SET NULL,
  roadmap_progress NUMERIC(5, 2) NOT NULL DEFAULT 0.00,
  status TEXT NOT NULL DEFAULT 'started'
    CHECK (status IN ('started', 'roadmap_pending', 'exam_pending', 'under_review', 'advanced', 'rejected')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (job_program_id, user_id)
);

CREATE INDEX IF NOT EXISTS idx_organizations_kind ON public.organizations(kind);
CREATE INDEX IF NOT EXISTS idx_organization_domains_domain ON public.organization_domains(domain);
CREATE INDEX IF NOT EXISTS idx_organization_memberships_user_id ON public.organization_memberships(user_id);
CREATE INDEX IF NOT EXISTS idx_organization_memberships_org_role ON public.organization_memberships(organization_id, role);
CREATE INDEX IF NOT EXISTS idx_resume_templates_org_status ON public.university_resume_templates(organization_id, status);
CREATE INDEX IF NOT EXISTS idx_resume_generations_user ON public.student_resume_generations(user_id);
CREATE INDEX IF NOT EXISTS idx_job_programs_org_status ON public.company_job_programs(organization_id, status);
CREATE INDEX IF NOT EXISTS idx_exam_attempts_exam_user ON public.exam_attempts(exam_id, user_id);
CREATE INDEX IF NOT EXISTS idx_job_applications_program_status ON public.job_applications(job_program_id, status);

CREATE OR REPLACE FUNCTION public.is_platform_admin()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.profiles
    WHERE id = auth.uid()
      AND platform_role IN ('owner', 'super_admin', 'managing_admin')
  );
$$ LANGUAGE SQL SECURITY DEFINER STABLE;

CREATE OR REPLACE FUNCTION public.is_org_member(target_org UUID)
RETURNS BOOLEAN AS $$
  SELECT public.is_platform_admin()
    OR EXISTS (
      SELECT 1
      FROM public.organization_memberships
      WHERE organization_id = target_org
        AND user_id = auth.uid()
        AND status = 'active'
    );
$$ LANGUAGE SQL SECURITY DEFINER STABLE;

CREATE OR REPLACE FUNCTION public.is_org_admin(target_org UUID)
RETURNS BOOLEAN AS $$
  SELECT public.is_platform_admin()
    OR EXISTS (
      SELECT 1
      FROM public.organization_memberships
      WHERE organization_id = target_org
        AND user_id = auth.uid()
        AND status = 'active'
        AND role IN ('university_admin', 'company_admin')
    );
$$ LANGUAGE SQL SECURITY DEFINER STABLE;

ALTER TABLE public.organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.organization_domains ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.organization_memberships ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.university_resume_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_resume_generations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.company_job_programs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.proctored_exams ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exam_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.job_applications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Platform admins can manage organizations" ON public.organizations
  FOR ALL USING (public.is_platform_admin())
  WITH CHECK (public.is_platform_admin());

CREATE POLICY "Organization members can view their organization" ON public.organizations
  FOR SELECT USING (public.is_org_member(id));

CREATE POLICY "Organization admins manage domains" ON public.organization_domains
  FOR ALL USING (public.is_org_admin(organization_id))
  WITH CHECK (public.is_org_admin(organization_id));

CREATE POLICY "Members can view memberships" ON public.organization_memberships
  FOR SELECT USING (public.is_org_member(organization_id));

CREATE POLICY "Organization admins manage memberships" ON public.organization_memberships
  FOR ALL USING (public.is_org_admin(organization_id))
  WITH CHECK (public.is_org_admin(organization_id));

CREATE POLICY "Members can view resume templates" ON public.university_resume_templates
  FOR SELECT USING (public.is_org_member(organization_id));

CREATE POLICY "University admins manage resume templates" ON public.university_resume_templates
  FOR ALL USING (public.is_org_admin(organization_id))
  WITH CHECK (public.is_org_admin(organization_id));

CREATE POLICY "Students manage their generated resumes" ON public.student_resume_generations
  FOR ALL USING (user_id = auth.uid() OR public.is_org_admin(organization_id))
  WITH CHECK (user_id = auth.uid() OR public.is_org_admin(organization_id));

CREATE POLICY "Members can view job programs" ON public.company_job_programs
  FOR SELECT USING (public.is_org_member(organization_id));

CREATE POLICY "Company admins manage job programs" ON public.company_job_programs
  FOR ALL USING (public.is_org_admin(organization_id))
  WITH CHECK (public.is_org_admin(organization_id));

CREATE POLICY "Members can view exams" ON public.proctored_exams
  FOR SELECT USING (
    EXISTS (
      SELECT 1
      FROM public.company_job_programs
      WHERE company_job_programs.id = proctored_exams.job_program_id
        AND public.is_org_member(company_job_programs.organization_id)
    )
  );

CREATE POLICY "Company admins manage exams" ON public.proctored_exams
  FOR ALL USING (
    EXISTS (
      SELECT 1
      FROM public.company_job_programs
      WHERE company_job_programs.id = proctored_exams.job_program_id
        AND public.is_org_admin(company_job_programs.organization_id)
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1
      FROM public.company_job_programs
      WHERE company_job_programs.id = proctored_exams.job_program_id
        AND public.is_org_admin(company_job_programs.organization_id)
    )
  );

CREATE POLICY "Candidates manage their exam attempts" ON public.exam_attempts
  FOR ALL USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Company admins view exam attempts" ON public.exam_attempts
  FOR SELECT USING (
    EXISTS (
      SELECT 1
      FROM public.proctored_exams
      JOIN public.company_job_programs ON company_job_programs.id = proctored_exams.job_program_id
      WHERE proctored_exams.id = exam_attempts.exam_id
        AND public.is_org_admin(company_job_programs.organization_id)
    )
  );

CREATE POLICY "Applicants manage their applications" ON public.job_applications
  FOR ALL USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Company admins view applications" ON public.job_applications
  FOR SELECT USING (
    EXISTS (
      SELECT 1
      FROM public.company_job_programs
      WHERE company_job_programs.id = job_applications.job_program_id
        AND public.is_org_admin(company_job_programs.organization_id)
    )
  );

CREATE TRIGGER handle_organizations_updated_at
  BEFORE UPDATE ON public.organizations
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER handle_organization_memberships_updated_at
  BEFORE UPDATE ON public.organization_memberships
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER handle_resume_templates_updated_at
  BEFORE UPDATE ON public.university_resume_templates
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER handle_resume_generations_updated_at
  BEFORE UPDATE ON public.student_resume_generations
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER handle_job_programs_updated_at
  BEFORE UPDATE ON public.company_job_programs
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER handle_proctored_exams_updated_at
  BEFORE UPDATE ON public.proctored_exams
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER handle_exam_attempts_updated_at
  BEFORE UPDATE ON public.exam_attempts
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER handle_job_applications_updated_at
  BEFORE UPDATE ON public.job_applications
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

