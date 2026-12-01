export const isValidEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

export const isValidPassword = (password) =>
  /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^a-zA-Z0-9]).{8,}$/.test(password);

export const validateUserForm = (form) => {
  const errors = {};

  if (form.name.trim().length < 3) errors.name = "Informe o nome.";
  if (!isValidEmail(form.email)) errors.email = "Informe um e-mail válido.";
  if (!isValidPassword(form.password))
    errors.password =
      "Use 8 ou mais caracteres, com maiúscula, minúscula, número e símbolo.";
  if (form.confirmPassword !== form.password)
    errors.confirmPassword = "As senhas não coincidem.";
  if (!form.confirmData)
    errors.confirmData = "Confirme que os dados estão corretos.";

  return errors;
};

export const isValidYouTubeURL = (value) => {
  try {
    const url = new URL(value);

    if (!["http:", "https:"].includes(url.protocol)) {
      return false;
    }

    const hostname = url.hostname.toLowerCase();

    const isYouTube =
      hostname === "youtube.com" ||
      hostname === "youtu.be" ||
      hostname.endsWith(".youtube.com");

    if (!isYouTube) return false;

    if (hostname === "youtu.be") {
      return /^\/[a-zA-Z0-9_-]{11}\/?$/.test(url.pathname);
    }

    if (url.pathname === "/watch") {
      return /^[a-zA-Z0-9_-]{11}$/.test(url.searchParams.get("v") || "");
    }

    return /^\/(shorts|embed|live)\/[a-zA-Z0-9_-]{11}\/?$/.test(url.pathname);
  } catch {
    return false;
  }
};

export const isValidImage = (file) => {
  if (!file) return true;
  const allowedImageTypes = ["image/jpeg", "image/png", "image/webp"];

  const allowedImageExtensions = ["jpg", "jpeg", "png", "webp"];

  const extension = file.name.split(".").pop().toLowerCase();

  const validExtension = allowedImageExtensions.includes(extension);
  const validMimeType = allowedImageTypes.includes(file.type);

  return validExtension && validMimeType;
};

export const validateProjectForm = (
  formData,
  imageTitle,
  imageFile,
  events,
  categories
) => {
  const errors = {};

  if (!formData.projectName.trim()) {
    errors.projectName = "O nome do projeto é obrigatório.";
  }

  if (!formData.eventId) {
    errors.eventId = "Selecione um evento.";
  } else if (
    !events.some((event) => String(event.id) === String(formData.eventId))
  ) {
    errors.eventId = "Selecione um evento válido.";
  }

  if (!categories.some((category) => category.value === formData.category)) {
    errors.category = "Selecione uma categoria válida.";
  }

  if (formData.authors.length === 0) {
    errors.authors = "Adicione pelo menos um autor.";
  }

  if (formData.authors.some((author) => !author.trim())) {
    errors.authors = "Os nomes dos autores não podem ser vazios.";
  }

  if (!formData.summary.trim()) {
    errors.summary = "O resumo é obrigatório.";
  } else if (formData.summary.length > 1000) {
    errors.summary = "O resumo deve possuir no máximo 1000 caracteres.";
  }

  if (!formData.description.trim()) {
    errors.description = "A descrição é obrigatória.";
  } else if (formData.description.length > 5000) {
    errors.description = "A descrição deve possuir no máximo 5000 caracteres.";
  }

  if (!formData.videoURL.trim()) {
    errors.videoURL = "A URL do vídeo é obrigatória.";
  } else if (!isValidYouTubeURL(formData.videoURL.trim())) {
    errors.videoURL = "Informe uma URL válida de um vídeo do YouTube.";
  }

  if (imageFile) {
    if (!imageTitle.trim()) {
      errors.imageTitle = "Informe o título da imagem.";
    } else if (imageTitle.trim().length < 3 || imageTitle.trim().length > 100) {
      errors.imageTitle = "O título deve possuir entre 3 e 100 caracteres.";
    }

    if (!isValidImage(imageFile)) {
      errors.imageFile =
        "Formato inválido. Envie uma imagem JPG, JPEG, PNG ou WEBP.";
    }
  }

  return errors;
};
