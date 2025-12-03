import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sidebar } from "./Sidebar";

interface SidebarItem {
  id: string;
  label: string;
  icon?: ReactNode;
}

interface SidebarSection {
  title: string;
  items: SidebarItem[];
}

interface DashboardLayoutProps {
  title: string;
  subtitle?: string;
  sections: SidebarSection[];
  activeTab: string;
  onTabChange: (id: string) => void;
  children: ReactNode;
  sidebarFooter?: ReactNode;
  userInitials?: string;
  onProfileClick?: (option: string) => void;
  showContactUs?: boolean;
}

export function DashboardLayout({
  title,
  subtitle,
  sections,
  activeTab,
  onTabChange,
  children,
  sidebarFooter,
  userInitials = "U",
  onProfileClick,
  showContactUs = false,
}: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Top Navigation */}
      <nav className="sticky top-0 z-40 border-b border-border bg-card/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center text-white font-bold text-sm">
              TZ
            </div>
            <span className="font-bold text-lg hidden sm:inline">{title}</span>
          </Link>

          <div className="flex items-center gap-4">
            {showContactUs && (
              <button className="text-sm hover:text-primary transition hidden sm:block">
                Contact Us
              </button>
            )}
            {userInitials && onProfileClick && (
              <button
                onClick={() => onProfileClick("profile")}
                className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent text-white flex items-center justify-center font-semibold hover:opacity-90 transition"
              >
                {userInitials}
              </button>
            )}
          </div>
        </div>
      </nav>

      <div className="flex">
        {/* Sidebar */}
        <Sidebar
          sections={sections}
          activeTab={activeTab}
          onTabChange={onTabChange}
          footer={sidebarFooter}
        />

        {/* Main Content */}
        <main className="flex-1 min-h-screen bg-gradient-to-b from-background to-muted/30">
          <div className="max-w-6xl mx-auto px-6 py-8">
            {title && (
              <div className="mb-8">
                <h1 className="text-3xl font-bold mb-2">{title}</h1>
                {subtitle && (
                  <p className="text-muted-foreground">{subtitle}</p>
                )}
              </div>
            )}
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
