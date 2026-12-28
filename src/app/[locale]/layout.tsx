import { Header } from "@/components/public/header";
import { Footer } from "@/components/public/footer";
import { MobileNav } from "@/components/public/mobile-nav";

export const instant = false;

export default function LocaleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pb-20 md:pb-0">{children}</main>
      <Footer />
      <MobileNav />
    </div>
  );
}