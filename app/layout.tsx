import "./../styles/globals.css";
import ThemeToggle from "@/components/ThemeToggle";

export const metadata = {
  title: "Cacto AI",
  description: "Dashboard RAG Multi-Tenant",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className="min-h-dvh bg-background text-text-primary">
        <header className="sticky top-0 z-50 bg-surface border-b border-border">
          <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-end">
            <ThemeToggle />
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
