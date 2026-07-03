type Tab = "email" | "mobile";

type LoginTabsProps = {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
};

export default function LoginTabs({ activeTab, onTabChange }: LoginTabsProps) {
  return (
    <div className="mt-8 flex gap-6 border-b border-gray-100 pb-2 text-base font-semibold">
      {/* Email Tab Button */}
      <button
        type="button"
        onClick={() => onTabChange("email")}
        className={`relative pb-2 transition-all ${
          activeTab === "email"
            ? "text-teal-600 after:absolute after:bottom-[-9px] after:left-0 after:h-[3px] after:w-full after:bg-teal-600"
            : "text-gray-400 hover:text-gray-600"
        }`}
      >
        Email
      </button>

      {/* Mobile Tab Button */}
      <button
        type="button"
        onClick={() => onTabChange("mobile")}
        className={`relative pb-2 transition-all ${
          activeTab === "mobile"
            ? "text-teal-600 after:absolute after:bottom-[-9px] after:left-0 after:h-[3px] after:w-full after:bg-teal-600"
            : "text-gray-400 hover:text-gray-600"
        }`}
      >
        Mobile No.
      </button>
    </div>
  );
}
