import { notFound } from "next/navigation";
import { AppShell } from "@/components/dashboard/app-shell";
import { PageContent } from "@/components/dashboard/page-content";
import { roleLinks, type Role } from "@/data/demo-data";

const roles: Role[] = ["patient", "pharmacy", "doctor", "health-worker", "admin"];

export const instant = false;

export function generateStaticParams() {
  return roles.flatMap((role) => roleLinks[role].map((link) => {
    const [, routeRole, section] = link.href.split("/");
    return { role: routeRole, section };
  }));
}

export default async function WorkspacePage({
  params,
}: {
  params: Promise<{ role: string; section: string }>;
}) {
  const { role: roleParam, section } = await params;
  const role = roles.find((item) => item === roleParam);
  if (!role || !roleLinks[role].some((item) => item.href === `/${role}/${section}`)) {
    notFound();
  }

  return (
    <AppShell role={role} section={section}>
      <PageContent role={role} section={section} />
    </AppShell>
  );
}
