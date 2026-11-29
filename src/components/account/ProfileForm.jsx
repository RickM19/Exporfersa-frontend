import { useState } from "react";
import AuthField from "../auth/AuthField";
import Button from "../UI/Button";
import { useApiRequest } from "../../hooks/useApiRequest";
import { useAuth } from "../../hooks/useAuth";
import { authService } from "../../services/authService";
import { isValidEmail } from "../../utils/validators";

const validate = (form) => {
  const errors = {};

  if (form.name.trim().length < 3) errors.name = "Informe seu nome.";
  if (!isValidEmail(form.email)) errors.email = "Informe um e-mail válido.";

  return errors;
};

const ProfileForm = ({ onCancel, onSuccess }) => {
  const { user, setUser } = useAuth();
  const { execute, loading } = useApiRequest();

  const [form, setForm] = useState({ name: user.username, email: user.email });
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
      const updatedUser = await execute(() =>
        authService.updateUser(user.id, {
          username: form.name.trim(),
          email: form.email.trim()
        })
      );

      setUser(updatedUser);
      onSuccess("Dados atualizados com sucesso.");
    } catch (error) {
      setSaveError(
        error.response?.status === 409
          ? error.response.data.detail
          : "Não foi possível salvar as alterações."
      );
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full mt-6">
      <AuthField
        id="name"
        label="Nome"
        placeholder="Digite seu nome"
        value={form.name}
        onChange={handleChange}
        error={errors.name}
      />
      <AuthField
        id="email"
        label="Email"
        type="email"
        placeholder="Digite seu email"
        value={form.email}
        onChange={handleChange}
        error={errors.email}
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

export default ProfileForm;
