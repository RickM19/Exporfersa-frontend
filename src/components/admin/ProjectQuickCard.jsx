import { NavLink } from "react-router-dom";
import defaultProjectImage from "../../assets/people_on_table.jpg";
import Button from "../UI/Button";
import { ArrowRight } from "lucide-react";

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
  authors.map((name) => {
    names += name + " ";
  });

  return(
    <div className="w-full max-w-md rounded-xl shadow-md overflow-hidden bg-white">
      <img 
        src={image || defaultProjectImage} 
        alt={`Imagem do projeto ${projectName}`}
        className="w-full h-32 object-contain"
      />
      <div className="flex flex-col p-4 gap-4">
        <section className="w-full flex flex-row justify-between items-center text-center">
          <h1 className="justify-self-start text-2xl text-text-primary">{projectName}</h1>
        </section>
        <section className="w-full flex flex-row justify-around">
          <h2 className="justify-self-start text-sm text-text-primary">{eventName}</h2>
          <span className="p-1 rounded-sm bg-blue-100 text-category-engineering text-xs">
            {category}
          </span>
          <span className="p-1 rounded-sm bg-blue-100 text-category-health text-xs">
            {status}
          </span>
        </section>
          <p className="text-base text-center text-secondary">{names}</p>
          <p className="text-justify text-xs text-primary">{summary}</p>
        <NavLink to={projectURL} className="flex flex-row items-center justify-center px-4">
          <Button type="ghost" className="" value={"visualizar projeto"} />
          <ArrowRight className="text-secondary" />
        </NavLink>
      </div>
    </div>
  );

}

export default ProjectQuickCard
