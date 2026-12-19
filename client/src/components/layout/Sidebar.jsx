import {
  House,
  BookOpen,
  PlusCircle,
  Refrigerator,
  Sparkles,
  History,
  Settings,
  ChefHat,
} from "lucide-react";

const menuItems = [
  { id: "home", label: "Home", icon: House },
  { id: "recipes", label: "My Recipes", icon: BookOpen },
  { id: "preserve", label: "Preserve a Recipe", icon: PlusCircle },
  { id: "kitchen", label: "My Kitchen", icon: Refrigerator },
  { id: "companion", label: "AI Cooking Companion", icon: Sparkles },
  { id: "history", label: "Cooking History", icon: History },
];

export default function Sidebar({
  activeItem = "home",
  onNavigate = () => {},
  onToggle = () => {},
}) {
  return (
    <aside className="flex h-full w-[255px] flex-col border-r border-[#e8dfd2] bg-[#f3eee5] px-5 py-7">

      <div className="mb-10 flex items-center gap-3 px-1">
        <button
          type="button"
          onClick={onToggle}
          aria-label="Toggle sidebar"
          title="Toggle sidebar"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#9a573c] text-[#fffaf4] transition hover:bg-[#85482f]"
        >
          <ChefHat size={23} />
        </button>

        <div>
          <h2 className="font-serif text-2xl font-bold text-[#3c3028]">
            SwaadSutra
          </h2>
          <p className="text-[10px] tracking-widest text-[#927e6c]">
            RECIPES WITH A STORY
          </p>
        </div>
      </div>

      <p className="mb-4 px-3 text-[10px] font-bold tracking-[1.5px] text-[#a18e7c]">
        YOUR KITCHEN
      </p>

      <nav className="flex flex-col gap-1.5">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const active = activeItem === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-[13px] transition-all duration-200 ${
                active
                  ? "bg-[#ead9ca] font-semibold text-[#934e35]"
                  : "text-[#74685c] hover:bg-[#eae1d5] hover:text-[#8e4e36]"
              }`}
            >
              <Icon size={19} strokeWidth={1.8} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="mt-auto">
        <div className="mb-5 rounded-xl border border-[#e7d8c8] bg-[#eee4d8] p-4">
          <span className="text-xl text-[#a45d3e]">✦</span>
          <p className="mt-2 font-serif text-lg leading-snug text-[#665346]">
            Every recipe has a story.
            <br />
            Keep yours alive.
          </p>
        </div>

        <button
          onClick={() => onNavigate("settings")}
          className="flex w-full items-center gap-3 border-t border-[#e5d9ca] py-4 text-left text-sm text-[#74685c] hover:text-[#934e35]"
        >
          <Settings size={19} />
          Settings
        </button>

        <p className="px-2 text-[11px] text-[#9b8b7b]">
          Made with warmth <span className="text-[#b56b4c]">♥</span>
        </p>
      </div>
    </aside>
  );
}
