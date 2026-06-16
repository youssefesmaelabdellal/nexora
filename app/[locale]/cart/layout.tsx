import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";

export default async function CartLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <>
      {/* Re-use shell from homepage via nested layout would be ideal; for now minimal */}
      {children}
    </>
  );
}
