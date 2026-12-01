import { useParams, Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { User, Users, Tag, ArrowLeft } from "lucide-react";
import GridContainer from "../../components/GridContainer";
import Card from "../../components/UI/Card";
import { getProjectById } from "../../services/projectService";
import { useApiRequest } from "../../hooks/useApiRequest";
import * as commentService from "../../services/commentService";
import { useAuth } from "../../hooks/useAuth";
import LoadingSpinner from "../../components/UI/LoadingSpinner";
import {
  ProjectComments,
  ProjectCommentsForm,
  ProjectCommentsHeader,
  ProjectCommentsList
} from "../../components/projects/projectsComments";

const categoryLabels = {
  CIENCIAS_AGRARIAS: "Ciências Agrárias",
  ENGENHARIA: "Engenharias",
  CIENCIAS_HUMANAS: "Ciências Humanas",
  CIENCIAS_EXATAS_E_DA_TERRA: "Ciências Exatas e da Terra",
  CIENCIAS_BIOLOGICAS: "Ciências Biológicas",
  CIENCIAS_SOCIAIS_E_APLICADAS: "Ciências Sociais e Aplicadas",
  CIENCIAS_DA_SAUDE: "Ciências da Saúde"
};
const getYoutubeEmbedUrl = (url) => {
  if (!url) return null;

  try {
    const parsedUrl = new URL(url);

    if (parsedUrl.hostname.includes("youtube.com")) {
      const videoId = parsedUrl.searchParams.get("v");

      if (videoId) {
        return `https://www.youtube.com/embed/${videoId}`;
      }

      if (parsedUrl.pathname.startsWith("/embed/")) {
        return url;
      }
    }

    if (parsedUrl.hostname === "youtu.be") {
      const videoId = parsedUrl.pathname.slice(1);

      if (videoId) {
        return `https://www.youtube.com/embed/${videoId}`;
      }
    }
  } catch {
    return null;
  }

  return null;
};

const API_BASE_URL = import.meta.env.VITE_API_URL;

const ProjectPage = () => {
  const { id } = useParams();
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();

  const [project, setProject] = useState(null);
  const [comments, setComments] = useState([]);
  const [commentMessage, setCommentMessage] = useState("");

  const { execute, loading, error } = useApiRequest();
  const {
    execute: executeGetComments,
    loading: loadingComments,
    error: commentsError
  } = useApiRequest();

  const {
    execute: executeCreateComment,
    loading: submittingComment,
    error: commentError
  } = useApiRequest();

  const { execute: executeUpdateComment } = useApiRequest();

  const { execute: executeDeleteComment } = useApiRequest();

  useEffect(() => {
    const controller = new AbortController();

    const fetchData = async () => {
      const [projectResult, commentsResult] = await Promise.allSettled([
        execute(() => getProjectById(id, controller.signal)),
        executeGetComments(() => commentService.getAll(id, controller.signal))
      ]);

      if (controller.signal.aborted) return;

      if (projectResult.status === "fulfilled") {
        setProject(projectResult.value);
      } else {
        setProject(null);
      }

      if (commentsResult.status === "fulfilled") {
        setComments(commentsResult.value);
      } else {
        setComments([]);
      }
    };

    fetchData();

    return () => controller.abort();
  }, [id, execute, executeGetComments]);

  const handleComment = async () => {
    const message = commentMessage.trim();

    if (!message) return;

    try {
      const createdComment = await executeCreateComment(() =>
        commentService.create(id, message)
      );

      setComments((prev) => [createdComment, ...prev]);

      setCommentMessage("");
    } catch {}
  };

  const handleUpdateComment = async (commentId, message) => {
    const updatedComment = await executeUpdateComment(() =>
      commentService.update(id, commentId, message)
    );

    setComments((prev) =>
      prev.map((comment) =>
        comment.id === commentId ? updatedComment : comment
      )
    );

    return updatedComment;
  };

  const handleDeleteComment = async (commentId) => {
    await executeDeleteComment(() => commentService.remove(id, commentId));

    setComments((prev) => prev.filter((comment) => comment.id !== commentId));
  };

  if (loading) {
    return (
      <div className="flex gap-2 items-center justify-center min-h-64">
        <LoadingSpinner size={20} />
        <p className="text-sm text-muted">Carregando projeto...</p>
      </div>
    );
  }

  if (error) {
    return (
      <main className="flex flex-col items-center justify-center gap-4 py-16">
        <h1 className="text-2xl font-bold">
          Não foi possível carregar o projeto
        </h1>

        <p className="text-sm text-muted">
          {error.response?.data?.message || "Ocorreu um erro inesperado."}
        </p>

        <Link
          to="/projetos"
          className="flex items-center gap-2 text-sm text-secondary hover:underline"
        >
          <ArrowLeft size={16} />
          Voltar para projetos
        </Link>
      </main>
    );
  }

  if (!project) {
    return (
      <main className="flex flex-col items-center justify-center gap-4 py-16">
        <h1 className="text-2xl font-bold">Projeto não encontrado</h1>

        <p className="text-sm text-muted">
          O projeto solicitado não existe ou não está disponível.
        </p>

        <Link
          to="/projetos"
          className="flex items-center gap-2 text-sm text-secondary hover:underline"
        >
          <ArrowLeft size={16} />
          Voltar para projetos
        </Link>
      </main>
    );
  }

  const videoEmbedUrl = getYoutubeEmbedUrl(project.videoURL);

  const category = categoryLabels[project.category] || project.category;
  console.log("Imagens do projeto:", project.images);
  return (
    <main className="flex flex-col gap-8">
      {/* Cabeçalho */}
      <section className="flex flex-col gap-4">
        <span className="text-sm text-muted">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-sm text-muted font-semibold hover:text-secondary transition-colors w-fit cursor-pointer"
          >
            <ArrowLeft size={16} />
            Voltar
          </button>
          Início / Projetos / {project.projectName}
        </span>

        <div className="flex flex-col gap-3">
          <h1 className="text-2xl font-bold">{project.projectName}</h1>

          {/* Categoria */}
          <div className="flex items-center gap-2">
            <Tag size={16} className="text-secondary" />

            <span className="text-sm text-secondary">{category}</span>
          </div>
        </div>

        {/* Resumo */}
        <Card width="full">
          <div className="flex flex-col gap-2">
            <h2 className="text-xl font-bold">Resumo</h2>

            <p className="text-sm text-muted leading-relaxed">
              {project.summary}
            </p>
          </div>
        </Card>
      </section>

      {/* Autores */}
      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <Users size={20} className="text-secondary" />
          Autores
        </h2>

        {project.authors?.length > 0 ? (
          <GridContainer>
            {project.authors.map((author, index) => (
              <Card key={`${author}-${index}`} width="full">
                <div className="flex items-center gap-3">
                  <User className="w-10 h-10 p-2 rounded-full bg-accent-foreground text-white" />

                  <span className="text-sm font-medium">{author}</span>
                </div>
              </Card>
            ))}
          </GridContainer>
        ) : (
          <p className="text-sm text-muted">Nenhum autor informado.</p>
        )}
      </section>

      {/* Descrição */}
      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-bold">Descrição do projeto</h2>

        <Card width="full">
          <p className="text-sm text-muted leading-relaxed whitespace-pre-line">
            {project.description || "Nenhuma descrição informada."}
          </p>
        </Card>
      </section>

      {/* Vídeo */}
      {videoEmbedUrl && (
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold">Apresentação em vídeo</h2>

          <div className="w-full max-w-200 aspect-video">
            <iframe
              src={videoEmbedUrl}
              title={`Apresentação do projeto ${project.projectName}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
              className="w-full h-full rounded-md"
            />
          </div>
        </section>
      )}

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-bold">Galeria de imagens</h2>

        {project.images?.length > 0 ? (
          <div className="flex gap-3 overflow-x-auto pb-2">
            {project.images.map((image, index) => (
              <img
                key={index}
                src={`${API_BASE_URL}/images/${image.imageURL}`}
                alt={`Imagem ${index + 1} do projeto ${project.projectName}`}
                loading="lazy"
                className="w-80 h-56 shrink-0 object-cover rounded-md border-2 border-border shadow-accent shadow-md"
              />
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted">
            Nenhuma imagem disponível para este projeto.
          </p>
        )}
      </section>

      {project.status === "APPROVED" && (
        <ProjectComments
          comments={comments}
          loading={loadingComments}
          error={commentsError}
          onUpdate={handleUpdateComment}
          onDelete={handleDeleteComment}
          currentUserId={user?.id}
        >
          <ProjectCommentsHeader />

          {isAuthenticated && (
            <ProjectCommentsForm
              value={commentMessage}
              onChange={setCommentMessage}
              onSubmit={handleComment}
              submitting={submittingComment}
              error={commentError}
            />
          )}

          <ProjectCommentsList />
        </ProjectComments>
      )}
    </main>
  );
};

export default ProjectPage;
