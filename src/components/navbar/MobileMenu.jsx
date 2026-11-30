import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X, LayoutDashboard } from "lucide-react";
import Button from "../UI/Button";
import { useAuth } from "../../hooks/useAuth";
import UserMenu from "./UserMenu";

const MobileMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, isAuthenticated } = useAuth();

  const closeMenu = () => setIsOpen(false);

  const linkStyle = ({ isActive }) =>
    `w-full flex items-center justify-center text-center py-3 text-lg font-medium transition-colors ${
      isActive
        ? "text-secondary-600 font-semibold"
        : "text-text-secondary hover:text-text-primary"
    }`;

  return (
    <div className="md:hidden">
      {/* Open button */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Abrir menu"
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        className="p-2 text-text-primary"
      >
        <Menu size={26} />
      </button>

      {/* Mobile navigation */}
      <div
        id="mobile-navigation"
        aria-hidden={!isOpen}
        className={`
          fixed inset-0 z-60 bg-surface
          flex flex-col
          transition-all duration-300 ease-in-out
          ${
            isOpen
              ? "visible opacity-100"
              : "invisible opacity-0 pointer-events-none delay-300"
          }
        `}
      >
        {/* Header */}
        <div className="h-20 shrink-0 px-6 flex items-center justify-between border-b border-border">
          <span className="flex items-center gap-2">
            <h1 className="tracking-tight text-2xl text-accent-foreground">
              ExporFersa
            </h1>
            <span className="size-1.5 bg-success rounded-xs" />
          </span>

          <button
            type="button"
            onClick={closeMenu}
            aria-label="Fechar menu"
            className="p-2 text-text-primary"
          >
            <X size={26} />
          </button>
        </div>

        {/* Content */}
        <div
          className={`
            flex-1 min-h-0 overflow-y-auto
            flex items-center justify-center
            px-8 py-8
            transition-transform duration-300 ease-in-out
            ${isOpen ? "translate-x-0" : "translate-x-full"}
          `}
        >
          <div className="w-full max-w-sm">
            {/* Navigation links */}
            <nav>
              <ul className="flex flex-col gap-2">
                <li>
                  <NavLink to="/" end className={linkStyle} onClick={closeMenu}>
                    Início
                  </NavLink>
                </li>

                <li>
                  <NavLink
                    to="/projetos"
                    className={linkStyle}
                    onClick={closeMenu}
                  >
                    Projetos
                  </NavLink>
                </li>

                <li>
                  <NavLink
                    to="/eventos"
                    className={linkStyle}
                    onClick={closeMenu}
                  >
                    Eventos
                  </NavLink>
                </li>

                {isAuthenticated && user?.role === "ADMIN" && (
                  <li>
                    <NavLink
                      to="/admin/gestao"
                      onClick={closeMenu}
                      className={({ isActive }) =>
                        `flex items-center justify-center gap-2 py-3 text-lg font-medium transition-colors ${
                          isActive
                            ? "text-secondary-600 font-semibold"
                            : "text-text-secondary hover:text-text-primary"
                        }`
                      }
                    >
                      <LayoutDashboard size={20} />
                      Gestão
                    </NavLink>
                  </li>
                )}
              </ul>
            </nav>

            {/* User actions */}
            <div className="mt-8 pt-6 border-t border-border flex justify-center">
              {!isAuthenticated ? (
                <NavLink to="/login" end onClick={closeMenu}>
                  <Button value="Login" className="font-semibold text-sm">
                    Login
                  </Button>
                </NavLink>
              ) : (
                <UserMenu />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileMenu;
