import { NavLink } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import Button from "../UI/Button";

import defaultProjectImage from "../../assets/people_on_table.jpg";


const ProjectQuickCard = ({
  id,
  projectName,
  authors=[],
  summary,
  image,
  category,
  status,
  eventName
}) => {

  const projectURL = `/projetos/${id}`;

  let names = "";
  authors.map((name) => {names += name + ", ";});
  names = names.substring(0, names.lastIndexOf(","));

  return(
    <div className="w-full h-full flex flex-col bg-white rounded-xl shadow-md overflow-hidden ">
      <img 
        src={image || defaultProjectImage} 
        alt={`Imagem do projeto ${projectName}`}
        className="w-full h-32 object-cover"
      />
      <div className="flex flex-col flex-1 p-4 gap-4 overflow-hidden">
        <h1 className="text-2xl text-center text-text-primary">{projectName}</h1>
        <h2 className="text-sm text-center text-text-primary">{eventName}</h2>

        <section className="w-full flex flex-row justify-center gap-4">
          <span className="p-1 rounded-sm bg-blue-100 text-category-engineering text-xs">
            {category}
          </span>
          <span className="p-1 rounded-sm bg-blue-100 text-category-health text-xs">
            {status}
          </span>
        </section>

        <p className="text-center text-secondary">{names}</p>
        <p className="text-justify text-xs text-primary">{summary}</p>

        <NavLink to={projectURL} className="flex flex-row items-center justify-center px-4 mt-auto">
          <Button type="ghost" className="" value={"visualizar projeto"} />
          <ArrowRight className="text-secondary" />
        </NavLink>
      </div>
    </div>
  );

}

export default ProjectQuickCard
