import { useRef, useState } from "react";
import Button from "../UI/Button";
import { useApiRequest } from "../../hooks/useApiRequest";
import { useAuth } from "../../hooks/useAuth";
import { authService } from "../../services/authService";

const MAX_SIZE = 5 * 1024 * 1024;

const PhotoActions = () => {
  const { user, setUser } = useAuth();
  const { execute, loading } = useApiRequest();

  const inputRef = useRef(null);
  const [error, setError] = useState("");

  const savePhoto = async (request) => {
    setError("");

    try {
      setUser(await execute(request));
    } catch {
      setError("Não foi possível alterar a foto.");
    }
  };

  const handleFile = (e) => {
    const file = e.target.files[0];
    e.target.value = "";

    if (!file) return;

    if (!/\.(jpe?g|png)$/i.test(file.name) || file.size > MAX_SIZE) {
      setError("Escolha uma imagem JPG ou PNG de até 5 MB.");
      return;
    }

    savePhoto(() => authService.addImage(user.id, file));
  };

  return (
    <div className="flex flex-col items-center">
      <input
        ref={inputRef}
        type="file"
        accept=".jpg,.jpeg,.png"
        className="hidden"
        onChange={handleFile}
      />

      <div className="flex">
        <Button
          type="ghost"
          value={loading ? "Enviando..." : "Alterar foto"}
          disabled={loading}
          onClick={() => inputRef.current.click()}
        />
        {user.imageURL && (
          <Button
            type="ghost"
            value="Remover foto"
            className="text-danger"
            disabled={loading}
            onClick={() => savePhoto(() => authService.deleteImage(user.id))}
          />
        )}
      </div>

      {error && <p className="text-danger text-sm">{error}</p>}
    </div>
  );
};

export default PhotoActions;
