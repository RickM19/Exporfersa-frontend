import { NavLink } from "react-router-dom";
import Button from "../UI/Button";

const AdminNavButton = ({name, to}) => {
  return(
    <NavLink to={to}>
      {({ isActive }) => (
      <Button 
        className={
          isActive 
          ? "bg-linear-to-b from-background from-80% to-primary-300 to-100% text-primary hover: cursor-default" 
          : "border-0 bg-background text-text-primary hover:text-secondary-50"
        }
        disable={isActive.toString()}
        value={name}
      />
      )}
    </NavLink>
  );
}

export default AdminNavButton;
