import { Search, Bell, ChevronDown, ChefHat } from "lucide-react";

export default function Navbar({
  title = "Your Kitchen",
  searchValue = "",
  onSearchChange = () => {},
  sidebarOpen = true,
  onToggleSidebar = () => {},
}) {
  return (
    <header className="flex min-h-[92px] flex-wrap items-center justify-between gap-4 border-b border-[#e8dfd2] bg-[#f3eee5] px-6 py-4 lg:px-10">

      <div className="flex items-center gap-4">
        {!sidebarOpen && (
          <button
            onClick={onToggleSidebar}
            aria-label="Open sidebar"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#9a573c] text-[#fffaf4] hover:bg-[#85482f]"
          >
            <ChefHat size={23} />
          </button>
        )}

        <div>
          <p className="text-[9px] font-bold tracking-[1.8px] text-[#a18e7c]">
            WELCOME TO SWAAD SUTRA
          </p>
          <h1 className="mt-1 font-serif text-2xl font-semibold text-[#3c3028] lg:text-3xl">
            {title}
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-3 lg:gap-5">
        <div className="flex w-36 items-center gap-2 rounded-xl border border-[#e8dfd2] bg-[#eee4d8] px-3 py-2.5 text-[#927e6c] sm:w-52">
          <Search size={18} />
          <input
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search recipes..."
            className="w-full min-w-0 bg-transparent text-xs text-[#44372e] outline-none placeholder:text-[#a99a8c]"
          />
        </div>

        <button
          aria-label="Notifications"
          className="relative grid h-10 w-10 place-items-center rounded-full border border-[#e8dfd2] text-[#74685c] hover:bg-[#eae1d5]"
        >
          <Bell size={19} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full border border-[#f3eee5] bg-[#b76b4c]" />
        </button>

        <button className="flex items-center gap-2 text-[#76675a]">
          <div className="grid h-9 w-9 place-items-center rounded-full bg-[#d9bca5] font-serif text-xl text-[#674431]">
            S
          </div>
          <div className="hidden text-left sm:block">
            <p className="text-[11px] font-semibold text-[#4b3d32]">
              My Kitchen
            </p>
            <p className="text-[10px] text-[#9c8c7d]">Home cook</p>
          </div>
          <ChevronDown size={16} className="hidden sm:block" />
        </button>
      </div>
    </header>
  );
}
