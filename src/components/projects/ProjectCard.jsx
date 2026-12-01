import { ArrowRight } from "lucide-react";
import Button from "../UI/Button";
import defaultProjectImage from "../../assets/people_on_table.jpg";
import { Link, NavLink } from "react-router-dom";
import Modal from "../UI/Modal/Modal";

const statusConfig = {
  PENDING: {
    label: "Em análise",
    style: "bg-yellow-100 text-yellow-700"
  },
  APPROVED: {
    label: "Aprovado",
    style: "bg-green-100 text-green-700"
  },
  REJECTED: {
    label: "Rejeitado",
    style: "bg-red-100 text-red-700"
  }
};

const categoryConfig = {
  CIENCIAS_AGRARIAS: "Ciências Agrárias",
  ENGENHARIA: "Engenharia",
  CIENCIAS_HUMANAS: "Ciências Humanas",
  CIENCIAS_EXATAS_E_DA_TERRA: "Ciências Exatas e da Terra",
  CIENCIAS_BIOLOGICAS: "Ciências Biológicas",
  CIENCIAS_SOCIAIS_E_APLICADAS: "Ciências Sociais e Aplicadas",
  CIENCIAS_DA_SAUDE: "Ciências da Saúde"
};

const ProjectCard = ({
  imageUrl,
  category,
  title,
  eventName,
  summary,
  projectId,
  handleDelete,
  handleUpdateStatus,
  status,
  manage,
  isAdmin,
  deleting,
  updating
}) => {
  const statusAction = {
    APPROVED: {
      label: "Aprovar",
      description: `Tem certeza que deseja aprovar o projeto "${title}"?`,
      buttonLabel: "Aprovar projeto",
      buttonType: "primary"
    },
    REJECTED: {
      label: "Rejeitar",
      description: `Tem certeza que deseja rejeitar o projeto "${title}"?`,
      buttonLabel: "Rejeitar projeto",
      buttonType: "destructive"
    }
  };
  const projectUrl = `/projetos/${projectId}`;

  const currentStatus = statusConfig[status] ?? {
    label: "Desconhecido",
    style: "bg-gray-100 text-gray-700"
  };
  const currentCategory = categoryConfig[category] ?? "Categoria desconhecida";
  return (
    <div className="shadow-md rounded-xl max-w-150 overflow-hidden bg-white">
      <div className="w-full xl:h-30 md:h-40 sm:h-50 flex items-center justify-center overflow-hidden">
        <img
          src={imageUrl || defaultProjectImage}
          alt={`Imagem do projeto ${title}`}
          className="w-full h-full object-cover object-center"
        />
      </div>

      <div className="p-4">
        <div className="mb-2 flex justify-between">
          <span className="p-1 rounded-sm bg-blue-100 text-category-exatas text-xs">
            {currentCategory}
          </span>

          {(manage || isAdmin) && (
            <span
              className={`p-1 rounded-sm text-xs font-medium ${currentStatus.style}`}
            >
              {currentStatus.label}
            </span>
          )}
        </div>

        <h1 className="text-l font-bold mb-1">{title}</h1>

        <p className="text-xs text-muted-foreground mb-1">
          Nome do evento - {eventName}
        </p>

        <p className="text-xs text-muted mb-2">{summary}</p>

        <NavLink
          className="text-sm text-secondary flex items-center cursor-pointer"
          to={projectUrl}
        >
          Visualizar projeto <ArrowRight className="size-5 ml-1" />
        </NavLink>

        {manage && (
          <div className="mt-2 flex gap-2">
            <Link to={`${projectId}/editar`} className="w-1/2">
              <Button value="Editar" type="secondary" width="w-full" />
            </Link>

            <div className="w-1/2">
              <Modal>
                <Modal.Trigger>
                  <Button
                    disabled={deleting}
                    value="Excluir"
                    type="destructive"
                    width="w-full"
                  />
                </Modal.Trigger>

                <Modal.Content>
                  <Modal.Header>
                    <Modal.Title>Excluir projeto?</Modal.Title>

                    <Modal.Description>
                      Tem certeza que deseja excluir o projeto "{title}"? Essa
                      ação não poderá ser desfeita.
                    </Modal.Description>
                  </Modal.Header>

                  <Modal.Footer>
                    <Modal.Close value="Cancelar" type="secondary" />

                    <Modal.Action
                      value="Excluir projeto"
                      type="destructive"
                      loading={deleting}
                      onClick={() => handleDelete(projectId)}
                    />
                  </Modal.Footer>
                </Modal.Content>
              </Modal>
            </div>
          </div>
        )}
        {isAdmin && status === "PENDING" && (
          <div className="mt-2 flex gap-2">
            {["APPROVED", "REJECTED"].map((status) => (
              <div className="w-1/2" key={status}>
                <Modal>
                  <Modal.Trigger>
                    <Button
                      value={statusAction[status].label}
                      type={statusAction[status].buttonType}
                      width="w-full"
                      disabled={updating}
                      onClick={() => setSelectedStatus(status)}
                    />
                  </Modal.Trigger>

                  <Modal.Content>
                    <Modal.Header>
                      <Modal.Title>
                        {statusAction[status].label} projeto?
                      </Modal.Title>

                      <Modal.Description>
                        {statusAction[status].description}
                      </Modal.Description>
                    </Modal.Header>

                    <Modal.Footer>
                      <Modal.Close value="Cancelar" type="secondary" />

                      <Modal.Action
                        value={statusAction[status].buttonLabel}
                        type={statusAction[status].buttonType}
                        onClick={() => {
                          handleUpdateStatus(projectId, status);
                          setSelectedStatus(null);
                        }}
                        disabled={updating}
                      />
                    </Modal.Footer>
                  </Modal.Content>
                </Modal>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;
