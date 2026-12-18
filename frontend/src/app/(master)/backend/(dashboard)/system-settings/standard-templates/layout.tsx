import StandardTemplatesShell from "@/components/master/system-settings/StandardTemplatesShell";

export default function MasterStandardTemplatesLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <StandardTemplatesShell>{children}</StandardTemplatesShell>;
}
