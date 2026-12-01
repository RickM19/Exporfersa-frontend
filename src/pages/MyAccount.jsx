import { useState } from "react";
import PasswordForm from "../components/account/PasswordForm";
import PhotoActions from "../components/account/PhotoActions";
import ProfileForm from "../components/account/ProfileForm";
import Avatar from "../components/UI/Avatar";
import Button from "../components/UI/Button";
import Card from "../components/UI/Card";
import { useAuth } from "../hooks/useAuth";
import { getImageUrl } from "../utils/getImageUrl";

const roleLabels = {
  ADMIN: "Administrador",
  USER: "Acadêmico",
  GUEST: "Visitante"
};

const MyAccount = () => {
  const { user } = useAuth();

  const [mode, setMode] = useState("view");
  const [success, setSuccess] = useState("");

  const changeMode = (newMode) => {
    setSuccess("");
    setMode(newMode);
  };

  const handleSuccess = (message) => {
    setSuccess(message);
    setMode("view");
  };

  return (
    <div className="flex flex-col gap-8">
      <span className="text-sm text-muted">Início / Minha conta</span>

      <Card
        width="w-full max-w-120"
        className="mx-auto p-6 flex flex-col items-center"
      >
        <Avatar src={getImageUrl(user.imageURL)} alt={user.username} />

        {mode === "profile" && (
          <>
            <PhotoActions />
            <ProfileForm
              onCancel={() => changeMode("view")}
              onSuccess={handleSuccess}
            />
          </>
        )}

        {mode === "password" && (
          <PasswordForm
            onCancel={() => changeMode("view")}
            onSuccess={handleSuccess}
          />
        )}

        {mode === "view" && (
          <>
            <h1 className="text-2xl font-bold mt-4">{user.username}</h1>
            <p className="text-muted">{user.email}</p>

            <span className="p-1 mt-2 rounded-sm bg-secondary-100 text-secondary text-xs">
              {roleLabels[user.role] ?? user.role}
            </span>

            {success && <p className="text-success text-sm mt-4">{success}</p>}

            <div className="flex gap-2 mt-6">
              <Button
                type="secondary"
                value="Editar perfil"
                onClick={() => changeMode("profile")}
              />
              <Button
                type="secondary"
                value="Alterar senha"
                onClick={() => changeMode("password")}
              />
            </div>
          </>
        )}
      </Card>
    </div>
  );
};

export default MyAccount;
