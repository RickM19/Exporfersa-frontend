import { User, Send } from "lucide-react";

import Card from "../../UI/Card";
import RequestState from "../../UI/RequestState";

import {
  ProjectCommentsContext,
  useProjectCommentsContext
} from "./ProjectCommentsContext";

function ProjectComments({
  comments,
  loading,
  error,
  children,
  className = ""
}) {
  return (
    <ProjectCommentsContext.Provider value={{ comments, loading, error }}>
      <section className={`flex flex-col gap-4 ${className}`}>
        {children}
      </section>
    </ProjectCommentsContext.Provider>
  );
}

function ProjectCommentsHeader({ children = "Comentários", className = "" }) {
  return <h2 className={`text-xl font-bold ${className}`}>{children}</h2>;
}

function ProjectCommentsForm({
  value,
  onChange,
  onSubmit,
  submitting,
  error,
  className = ""
}) {
  return (
    <Card width="full">
      <div className={`flex gap-3 ${className}`}>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Escreva um comentário..."
          className="flex-1 min-w-0 rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary"
        />

        <button
          onClick={onSubmit}
          disabled={!value.trim() || submitting}
          className="flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 text-sm text-white disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Send size={16} />
          {submitting ? "Enviando..." : "Comentar"}
        </button>
      </div>

      {error && (
        <p className="mt-2 text-sm text-muted">
          {error.response?.data?.message ||
            "Não foi possível enviar o comentário."}
        </p>
      )}
    </Card>
  );
}

function ProjectCommentsList({
  emptyMessage = "Nenhum comentário ainda. Seja o primeiro a comentar!",
  loadingMessage = "Carregando comentários...",
  errorMessage = "Não foi possível carregar os comentários.",
  className = ""
}) {
  const { comments, loading, error } = useProjectCommentsContext();

  return (
    <div className={`flex flex-col gap-5 ${className}`}>
      <RequestState
        loading={loading}
        error={error}
        empty={comments.length === 0 && emptyMessage}
        loadingMessage={loadingMessage}
        errorMessage={errorMessage}
      >
        {comments.map((comment) => (
          <ProjectCommentsItem key={comment.id} comment={comment} />
        ))}
      </RequestState>
    </div>
  );
}

function ProjectCommentsItem({ comment, className = "" }) {
  return (
    <Card width="full">
      <div className={`flex items-start gap-3 ${className}`}>
        <User className="w-10 h-10 shrink-0 p-2 rounded-full bg-accent-foreground text-white" />

        <span className="flex flex-col">
          <p className="text-sm font-semibold">{comment.username}</p>
          <p className="text-sm leading-relaxed">{comment.commentMessage}</p>
        </span>
      </div>
    </Card>
  );
}

export {
  ProjectComments,
  ProjectCommentsHeader,
  ProjectCommentsForm,
  ProjectCommentsList,
  ProjectCommentsItem
};
