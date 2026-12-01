import { useState } from "react";
import { User, Send, Pencil, Trash2, Check, X } from "lucide-react";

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
  onUpdate,
  onDelete,
  currentUserId,
  children,
  className = ""
}) {
  return (
    <ProjectCommentsContext.Provider
      value={{
        comments,
        loading,
        error,
        onUpdate,
        onDelete,
        currentUserId
      }}
    >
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
          maxLength={250}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Escreva um comentário..."
          className="flex-1 min-w-0 rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary"
        />

        <button
          type="button"
          onClick={onSubmit}
          disabled={!value.trim() || submitting}
          className="flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 text-sm text-white disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Send size={16} />
          {submitting ? "Enviando..." : "Comentar"}
        </button>
      </div>

      {error && (
        <p className="mt-2 text-sm text-danger">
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
  const { comments, loading, error, onUpdate, onDelete, currentUserId } =
    useProjectCommentsContext();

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
          <ProjectCommentsItem
            key={comment.id}
            comment={comment}
            onUpdate={onUpdate}
            onDelete={onDelete}
            canManage={comment.authId === currentUserId}
          />
        ))}
      </RequestState>
    </div>
  );
}

function ProjectCommentsItem({
  comment,
  onUpdate,
  onDelete,
  canManage,
  className = ""
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState(comment.commentMessage);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState(null);

  const handleUpdate = async () => {
    const trimmedMessage = message.trim();

    if (!trimmedMessage || trimmedMessage === comment.commentMessage) {
      setIsEditing(false);
      setMessage(comment.commentMessage);
      return;
    }

    try {
      setSaving(true);
      setError(null);

      await onUpdate(comment.id, trimmedMessage);

      setIsEditing(false);
    } catch {
      setError("Não foi possível atualizar o comentário.");
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setMessage(comment.commentMessage);
    setError(null);
    setIsEditing(false);
  };

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Tem certeza que deseja excluir este comentário?"
    );

    if (!confirmed) return;

    try {
      setDeleting(true);
      setError(null);

      await onDelete(comment.id);
    } catch {
      setError("Não foi possível excluir o comentário.");
      setDeleting(false);
    }
  };

  return (
    <Card width="full">
      <div className={`flex items-start gap-3 ${className}`}>
        <User className="w-10 h-10 shrink-0 p-2 rounded-full bg-accent-foreground text-white" />

        <div className="flex-1 min-w-0 flex flex-col gap-2">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-semibold">{comment.username}</p>

            {canManage && !isEditing && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsEditing(true)}
                  disabled={deleting}
                  title="Editar comentário"
                  className="text-muted hover:text-secondary transition-colors disabled:opacity-50"
                >
                  <Pencil size={16} />
                </button>

                <button
                  type="button"
                  onClick={handleDelete}
                  disabled={deleting}
                  title="Excluir comentário"
                  className="text-muted hover:text-danger transition-colors disabled:opacity-50"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            )}
          </div>

          {isEditing ? (
            <div className="flex flex-col gap-2">
              <textarea
                value={message}
                maxLength={250}
                onChange={(e) => setMessage(e.target.value)}
                disabled={saving}
                rows={3}
                className="w-full resize-none rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary"
              />

              <div className="flex items-center justify-between gap-3">
                <span className="text-xs text-muted">
                  {message.length}/250 caracteres
                </span>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={handleCancel}
                    disabled={saving}
                    className="flex items-center gap-1 text-sm text-muted hover:text-text-primary disabled:opacity-50"
                  >
                    <X size={16} />
                    Cancelar
                  </button>

                  <button
                    type="button"
                    onClick={handleUpdate}
                    disabled={!message.trim() || saving}
                    className="flex items-center gap-1 text-sm text-secondary hover:opacity-80 disabled:opacity-50"
                  >
                    <Check size={16} />
                    {saving ? "Salvando..." : "Salvar"}
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <p className="text-sm leading-relaxed whitespace-pre-line wrap-break-word">
              {comment.commentMessage}
            </p>
          )}

          {error && <p className="text-sm text-danger">{error}</p>}

          {deleting && (
            <p className="text-xs text-muted">Excluindo comentário...</p>
          )}
        </div>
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
