import { useState } from "react";
import { ChefHat } from "lucide-react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

export default function MainLayout({
  children,
  activeItem = "home",
  onNavigate = () => {},
  title = "Your Kitchen",
  searchValue = "",
  onSearchChange = () => {},
}) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setSidebarOpen((prev) => !prev);
  };

  return (
    <div className="flex min-h-screen bg-[#faf6f0] text-[#2c1e16]">

      <div
        className={`hidden shrink-0 overflow-hidden transition-all duration-300 lg:block ${
          sidebarOpen ? "w-[255px]" : "w-0"
        }`}
      >
        <div className="sticky top-0 h-screen w-[255px]">
          <Sidebar
            activeItem={activeItem}
            onNavigate={onNavigate}
            onToggle={toggleSidebar}
          />
        </div>
      </div>

      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/40" />

          <div className="relative h-full w-[255px]">
            <Sidebar
              activeItem={activeItem}
              onNavigate={(item) => {
                onNavigate(item);
                setSidebarOpen(false);
              }}
              onToggle={toggleSidebar}
            />
          </div>
        </div>
      )}

      <main className="min-w-0 flex-1">

        <div className="flex items-center gap-3 border-b border-[#e8dfd2] bg-[#f3eee5] px-5 py-4 lg:hidden">
          <button
            onClick={toggleSidebar}
            aria-label="Toggle sidebar"
            className="grid h-10 w-10 place-items-center rounded-xl bg-[#9a573c] text-[#fffaf4]"
          >
            <ChefHat size={23} />
          </button>
          <span className="font-serif text-xl font-bold text-[#3c3028]">
            SwaadSutra
          </span>
        </div>

        <div className="hidden lg:block">
          <Navbar
            title={title}
            searchValue={searchValue}
            onSearchChange={onSearchChange}
            sidebarOpen={sidebarOpen}
            onToggleSidebar={toggleSidebar}
          />
        </div>

        <div className="px-5 py-6 lg:px-10 lg:py-8">
          {children}
        </div>
      </main>
    </div>
  );
}
