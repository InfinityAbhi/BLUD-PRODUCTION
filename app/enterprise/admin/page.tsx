import type { Metadata } from "next"

import { EnterpriseAdminConsole } from "@/components/enterprise-admin-console"

export const metadata: Metadata = {
  title: "Enterprise Admin - Blud AI",
  description: "Restricted BLUD enterprise admin command center.",
}

export default function EnterpriseAdminPage() {
  return <EnterpriseAdminConsole />
}
