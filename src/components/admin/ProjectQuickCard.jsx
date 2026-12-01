import { NavLink } from "react-router-dom";
import { ArrowRight, Users, CalendarDays } from "lucide-react";

import Button from "../UI/Button";
import defaultProjectImage from "../../assets/people_on_table.jpg";

const categoryConfig = {
  CIENCIAS_AGRARIAS: "Ciências Agrárias",
  ENGENHARIA: "Engenharia",
  CIENCIAS_HUMANAS: "Ciências Humanas",
  CIENCIAS_EXATAS_E_DA_TERRA: "Ciências Exatas e da Terra",
  CIENCIAS_BIOLOGICAS: "Ciências Biológicas",
  CIENCIAS_SOCIAIS_E_APLICADAS: "Ciências Sociais e Aplicadas",
  CIENCIAS_DA_SAUDE: "Ciências da Saúde"
};

const statusConfig = {
  PENDING: {
    label: "Em análise",
    style: "bg-warning-50 text-warning-600 border-warning-100"
  },
  APPROVED: {
    label: "Aprovado",
    style: "bg-success-50 text-success-600 border-success-100"
  },
  REJECTED: {
    label: "Rejeitado",
    style: "bg-danger-50 text-danger-600 border-danger-100"
  }
};

const ProjectQuickCard = ({
  id,
  projectName,
  authors = [],
  summary,
  image,
  category,
  status,
  eventName
}) => {
  const projectURL = `/projetos/${id}`;

  const categoryLabel = categoryConfig[category] ?? "Categoria não informada";

  const currentStatus = statusConfig[status] ?? {
    label: "Desconhecido",
    style: "bg-surface-secondary text-muted-foreground border-border"
  };

  const authorsLabel = authors.length
    ? authors.join(", ")
    : "Autores não informados";

  return (
    <article className="group w-full h-full flex flex-col bg-surface rounded-xl border border-border-subtle shadow-card overflow-hidden transition-all duration-200 hover:shadow-dropdown hover:-translate-y-1">
      {/* Imagem */}
      <div className="relative w-full h-40 overflow-hidden bg-surface-secondary">
        <img
          src={image || defaultProjectImage}
          alt={`Imagem do projeto ${projectName}`}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />

        <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold bg-white/95 text-primary shadow-sm">
          {categoryLabel}
        </span>
      </div>

      {/* Conteúdo */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        <div>
          <div className="flex items-start justify-between gap-3">
            <h2 className="text-lg font-bold text-primary leading-snug line-clamp-2">
              {projectName}
            </h2>

            <span
              className={`shrink-0 px-2.5 py-1 rounded-full text-xs font-semibold border ${currentStatus.style}`}
            >
              {currentStatus.label}
            </span>
          </div>

          {eventName && (
            <p className="flex items-center gap-1.5 mt-2 text-xs text-text-secondary">
              <CalendarDays size={14} className="shrink-0" />
              <span className="line-clamp-1">{eventName}</span>
            </p>
          )}
        </div>

        <div className="flex items-start gap-2 text-sm text-text-secondary">
          <Users size={15} className="shrink-0 mt-0.5" />
          <p className="line-clamp-2">{authorsLabel}</p>
        </div>

        <p className="text-sm text-text-secondary leading-relaxed line-clamp-3 text-justify">
          {summary || "Este projeto ainda não possui um resumo."}
        </p>

        {/* Ação */}
        <NavLink
          to={projectURL}
          className="mt-auto pt-3 border-t border-border-subtle"
        >
          <Button
            type="ghost"
            width="w-full"
            className="flex items-center justify-center gap-2"
            value={
              <>
                Visualizar projeto
                <ArrowRight size={17} />
              </>
            }
          />
        </NavLink>
      </div>
    </article>
  );
};

export default ProjectQuickCard;
