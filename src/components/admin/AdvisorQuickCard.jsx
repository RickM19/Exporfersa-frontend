import { NavLink } from "react-router-dom";
import defaultProfileImage from "../../assets/shrek.jpg"
import { ArrowRight } from "lucide-react";

const AdvisorsQuickCard = ({
  id,
  email,
  username,
  role,
  image
}) => {

  const userURL = `/user/${id}`;

  return(
    <div className="max-w-fit h-40 rounded-xl shadow-md overflow-hidden bg-white flex flex-row py-4 px-2">
      <img 
        src={image ? image : defaultProfileImage} 
        alt="Imagem do usuário" 
        className="w-1/3 object-contain" 
      />
      <div className="w-full flex flex-col gap-1 justify-between px-4 ">
        <span className="w-fit p-1 rounded-sm bg-blue-100 text-category-engineering text-xs">
          {role}
        </span>
        <section className="w-full flex flex-row items-end gap-2 truncate">
          <p className="text-text-primary">E-mail: </p>
          <p className="text-secondary">{email}</p>
        </section>
        <section className="w-full flex flex-row items-end gap-2">
          <p className="text-text-primary">Nome: </p>
          <p className="text-secondary">{username}</p>
        </section>
        <NavLink to={userURL} className="flex flex-row gap-2">
          <p className="text-text-primary">Visualizar usuário</p>
          <ArrowRight className="text-secondary" />
        </NavLink>
      </div>
    </div>
  );
}

export default AdvisorsQuickCard;