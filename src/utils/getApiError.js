export function getApiError(error) {
  const data = error?.response?.data;

  return {
    detail: data?.detail ?? data?.title ?? "Ocorreu um erro inesperado.",
    title: data?.title ?? "Erro",
    status: data?.status ?? error?.response?.status,
    errors: data?.errors ?? {}
  };
}
