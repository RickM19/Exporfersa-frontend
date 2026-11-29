import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../../components/auth/AuthLayout";
import AuthField from "../../components/auth/AuthField";
import Button from "../../components/UI/Button";
import { useApiRequest } from "../../hooks/useApiRequest";
import { authService } from "../../services/authService";
import { isValidEmail, isValidPassword } from "../../utils/validators";

const initialForm = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
  confirmData: false
};

const validate = (form) => {
  const errors = {};

  if (form.name.trim().length < 3) errors.name = "Informe seu nome.";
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

const Register = () => {
  const { execute, loading } = useApiRequest();
  const navigate = useNavigate();

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [registerError, setRegisterError] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = validate(form);
    setErrors(newErrors);
    setRegisterError("");

    if (Object.keys(newErrors).length > 0) return;

    try {
      await execute(() =>
        authService.register({
          username: form.name.trim(),
          email: form.email.trim(),
          password: form.password
        })
      );

      navigate("/login", { replace: true, state: { registered: true } });
    } catch (error) {
      setRegisterError(
        error.response?.status === 409
          ? error.response.data.detail
          : "Não foi possível concluir o cadastro."
      );
    }
  };

  return (
    <AuthLayout
      breadcrumb="Cadastro de usuário"
      title="Cadastro de usuário"
      description="Crie sua conta aqui."
    >
      <form onSubmit={handleSubmit} noValidate>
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
          label="Email / Email Institucional"
          type="email"
          placeholder="Digite seu email"
          value={form.email}
          onChange={handleChange}
          error={errors.email}
        />
        <AuthField
          id="password"
          label="Senha"
          type="password"
          placeholder="Crie uma senha"
          value={form.password}
          onChange={handleChange}
          error={errors.password}
        />
        <AuthField
          id="confirmPassword"
          label="Confirmar senha"
          type="password"
          placeholder="Repita a senha"
          value={form.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
        />

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            name="confirmData"
            checked={form.confirmData}
            onChange={handleChange}
          />
          Confirmo que os dados estão corretos
        </label>
        <p className="mt-1 min-h-5 text-xs text-danger">{errors.confirmData}</p>

        {registerError && (
          <p className="text-danger text-sm mb-4">{registerError}</p>
        )}

        <Button
          htmlType="submit"
          value={loading ? "Cadastrando..." : "Cadastrar"}
          width="w-full"
          disabled={loading}
        />
      </form>

      <p className="mt-4 text-center">
        <Link to="/login" className="font-semibold text-secondary">
          Já tenho uma conta
        </Link>
      </p>
    </AuthLayout>
  );
};

export default Register;
