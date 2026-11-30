import { NavLink } from "react-router-dom";
import { LayoutDashboard } from "lucide-react";
import Button from "../UI/Button";
import { useAuth } from "../../hooks/useAuth";
import UserMenu from "./UserMenu";

const linkStyle = ({ isActive }) =>
  `flex items-center h-full border-b-2 text-sm font-medium transition-colors ${
    isActive
      ? "text-secondary-600 font-semibold border-secondary-600"
      : "text-text-secondary border-transparent hover:text-text-primary"
  }`;

const LargeMenu = () => {
  const { user, isAuthenticated } = useAuth();

  return (
    <div className="hidden md:flex items-center justify-between flex-1 h-full">
      <ul className="flex items-center gap-8 h-full ml-10">
        <li className="h-full">
          <NavLink to="/" className={linkStyle} end>
            Início
          </NavLink>
        </li>

        <li className="h-full">
          <NavLink to="/projetos" className={linkStyle}>
            Projetos
          </NavLink>
        </li>

        <li className="h-full">
          <NavLink to="/eventos" className={linkStyle}>
            Eventos
          </NavLink>
        </li>
      </ul>

      {!isAuthenticated ? (
        <NavLink to="/login" end>
          <Button value="Login" className="font-semibold text-sm">
            Login
          </Button>
        </NavLink>
      ) : (
        <div className="flex items-center gap-3">
          {user?.role === "ADMIN" && (
            <NavLink
              to="/admin/gestao"
              className={({ isActive }) =>
                `flex items-center gap-2 px-3 py-2 rounded-lg
                text-sm font-medium transition-colors ${
                  isActive
                    ? "text-secondary-600 bg-surface-secondary"
                    : "text-text-secondary hover:text-text-primary hover:bg-surface-secondary"
                }`
              }
            >
              <LayoutDashboard size={16} />
              Gestão
            </NavLink>
          )}

          <UserMenu />
        </div>
      )}
    </div>
  );
};

export default LargeMenu;
