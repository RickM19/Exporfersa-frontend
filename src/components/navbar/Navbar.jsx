import { NavLink } from "react-router-dom";
import LargeMenu from "./LargeMenu";
import MobileMenu from "./MobileMenu";

const Navbar = () => {
  return (
    <nav className="fixed z-50 top-0 left-0 w-full h-20 px-6 md:px-16 flex items-center justify-between border-b border-border bg-surface">
      {/* Logo */}
      <NavLink to="/" className="flex items-center gap-2 shrink-0">
        <h1 className="tracking-tight font text-2xl text-accent-foreground">
          ExporFersa
        </h1>
        <span className="size-1.5 bg-success rounded-xs" />
      </NavLink>

      {/* Desktop */}
      <LargeMenu />

      {/* Mobile */}
      <MobileMenu />
    </nav>
  );
};

export { Navbar };
