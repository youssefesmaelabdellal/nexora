import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function SubPageShell({
  children,
  title,
}: {
  children?: React.ReactNode;
  title: string;
}) {
  return (
    <main className="min-h-[60vh] py-12">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <h1 className="mb-8 text-heading-1 text-nexora-text-1">{title}</h1>
        {children}
      </div>
    </main>
  );
}

export { AnnouncementBar, Navbar, Footer };
