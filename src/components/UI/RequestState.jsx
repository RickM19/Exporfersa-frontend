import { cn } from "../../lib/cn";
import LoadingSpinner from "./LoadingSpinner";

const LayoutContainer = ({ className, children }) => {
  return (
    <div className={cn("flex items-center justify-center min-h-32 text-muted text-sm", className)}>
      {children}
    </div>
  );
};

const RequestState = ({
  loading,
  error,
  empty,
  loadingMessage = "Carregando...",
  errorMessage = "Não foi possível carregar os dados.",
  className,
  children
}) => {
  if (loading) {
    return (
      <LayoutContainer className={className}>
        <LoadingSpinner />
        {loadingMessage}
      </LayoutContainer>
    );
  }

  if (error) {
    return <LayoutContainer className={className}>{errorMessage}</LayoutContainer>;
  }

  if (empty) {
    return <LayoutContainer className={className}>{empty}</LayoutContainer>;
  }

  return children;
};

export default RequestState;
