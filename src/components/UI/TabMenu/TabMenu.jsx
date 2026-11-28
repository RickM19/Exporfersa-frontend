import { useState } from "react";
import { cn } from "../../../lib/utils";
import { TabMenuContext, useTabMenuContext } from "./TabMenuContext";

function TabMenu({ defaultValue, children, className }) {
  const [activeTab, setActiveTab] = useState(defaultValue);

  return (
    <TabMenuContext.Provider value={{ activeTab, setActiveTab }}>
      <div className={className}>{children}</div>
    </TabMenuContext.Provider>
  );
}

function List({ children, className }) {
  return (
    <div
      role="tablist"
      className={cn(
        "flex items-center gap-6 border-b border-border",
        className
      )}
    >
      {children}
    </div>
  );
}

function Trigger({ value, children, className }) {
  const { activeTab, setActiveTab } = useTabMenuContext();

  const isActive = activeTab === value;

  return (
    <button
      type="button"
      role="tab"
      aria-selected={isActive}
      onClick={() => setActiveTab(value)}
      className={cn(
        "relative -mb-px flex items-center gap-2 border-b-2 px-1 py-3",
        "text-sm font-medium transition-colors duration-200",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        isActive
          ? "border-primary text-primary"
          : "border-transparent text-muted hover:border-border hover:text-foreground",
        className
      )}
    >
      {children}
    </button>
  );
}

function Content({ value, children, className }) {
  const { activeTab } = useTabMenuContext();

  if (activeTab !== value) return null;

  return (
    <div role="tabpanel" className={className}>
      {children}
    </div>
  );
}

TabMenu.List = List;
TabMenu.Trigger = Trigger;
TabMenu.Content = Content;

export default TabMenu;
