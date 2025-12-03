import { ReactNode } from "react";

interface SidebarItem {
  id: string;
  label: string;
  icon?: ReactNode;
}

interface SidebarSection {
  title: string;
  items: SidebarItem[];
}

interface SidebarProps {
  sections: SidebarSection[];
  activeTab: string;
  onTabChange: (id: string) => void;
  footer?: ReactNode;
}

export function Sidebar({
  sections,
  activeTab,
  onTabChange,
  footer,
}: SidebarProps) {
  return (
    <aside className="w-64 border-r border-border bg-card/50 min-h-screen overflow-y-auto">
      <div className="p-6 space-y-6">
        {sections.map((section, idx) => (
          <nav key={idx} className="space-y-2">
            <div className="px-4 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              {section.title}
            </div>
            {section.items.map((item) => (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`w-full text-left px-4 py-2 rounded-lg font-medium transition flex items-center gap-2 ${
                  activeTab === item.id
                    ? "bg-primary text-white"
                    : "hover:bg-muted"
                }`}
              >
                {item.icon && item.icon}
                {item.label}
              </button>
            ))}
          </nav>
        ))}

        {footer && footer}
      </div>
    </aside>
  );
}
