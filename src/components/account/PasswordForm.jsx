import { useState } from "react";
import AuthField from "../auth/AuthField";
import Button from "../UI/Button";
import { useApiRequest } from "../../hooks/useApiRequest";
import { useAuth } from "../../hooks/useAuth";
import { authService } from "../../services/authService";
import { isValidPassword } from "../../utils/validators";

const initialForm = {
  oldPassword: "",
  newPassword: "",
  confirmPassword: ""
};

const validate = (form) => {
  const errors = {};

  if (!form.oldPassword) errors.oldPassword = "Informe sua senha atual.";
  if (!isValidPassword(form.newPassword))
    errors.newPassword =
      "Use 8 ou mais caracteres, com maiúscula, minúscula, número e símbolo.";
  if (form.confirmPassword !== form.newPassword)
    errors.confirmPassword = "As senhas não coincidem.";

  return errors;
};

const PasswordForm = ({ onCancel, onSuccess }) => {
  const { user } = useAuth();
  const { execute, loading } = useApiRequest();

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [saveError, setSaveError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = validate(form);
    setErrors(newErrors);
    setSaveError("");

    if (Object.keys(newErrors).length > 0) return;

    try {
      await execute(() =>
        authService.updatePassword(user.id, {
          oldPassword: form.oldPassword,
          newPassword: form.newPassword
        })
      );

      onSuccess("Senha alterada com sucesso.");
    } catch (error) {
      setSaveError(
        error.response?.status === 409
          ? error.response.data.detail
          : "Não foi possível alterar a senha."
      );
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full mt-6">
      <AuthField
        id="oldPassword"
        label="Senha atual"
        type="password"
        placeholder="Digite sua senha atual"
        value={form.oldPassword}
        onChange={handleChange}
        error={errors.oldPassword}
      />
      <AuthField
        id="newPassword"
        label="Nova senha"
        type="password"
        placeholder="Crie uma nova senha"
        value={form.newPassword}
        onChange={handleChange}
        error={errors.newPassword}
      />
      <AuthField
        id="confirmPassword"
        label="Confirmar nova senha"
        type="password"
        placeholder="Repita a nova senha"
        value={form.confirmPassword}
        onChange={handleChange}
        error={errors.confirmPassword}
      />

      {saveError && <p className="text-danger text-sm mb-4">{saveError}</p>}

      <div className="flex gap-2">
        <Button
          type="secondary"
          value="Cancelar"
          width="w-full"
          disabled={loading}
          onClick={onCancel}
        />
        <Button
          htmlType="submit"
          value={loading ? "Salvando..." : "Salvar"}
          width="w-full"
          disabled={loading}
        />
      </div>
    </form>
  );
};

export default PasswordForm;
