import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Info } from "lucide-react";
import Form from "../../components/Form";
import Input from "../../components/UI/Input";
import { useApiRequest } from "../../hooks/useApiRequest";
import { addAdmin } from "../../services/adminService";
import { getApiError } from "../../utils/getApiError";
import { validateUserForm } from "../../utils/validators";

const initialForm = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
  confirmData: false
};

const RegisterAdvisor = () => {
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

    const newErrors = validateUserForm(form);
    setErrors(newErrors);
    setRegisterError("");

    if (Object.keys(newErrors).length > 0) return;

    try {
      await execute(() =>
        addAdmin({
          username: form.name.trim(),
          email: form.email.trim(),
          password: form.password,
          role: "ADMIN"
        })
      );

      navigate("/admin/orientadores", {
        replace: true,
        state: { registered: true }
      });
    } catch (error) {
      setRegisterError(getApiError(error).detail);
    }
  };

  return (
    <div className="flex justify-center items-center h-full w-full">
      <Form
        width="xl:w-1/2 md:w-3/4 sm:w-[100%]"
        title="Cadastrar orientador"
        description="Cadastro realizado pela instituição responsável"
        action={loading ? "Cadastrando..." : "Cadastrar orientador"}
        onSubmit={handleSubmit}
        isSubmiting={loading}
      >
        <div className="rounded-md bg-secondary-100 p-4 flex gap-2">
          <Info className="text-secondary" />
          <div>
            <p className="text-secondary">Perfil: Orientador</p>
            <p className="text-sm text-muted-foreground">O orientador terá acesso de administrador</p>
          </div>
        </div>

        <Input
          label="Nome"
          name="name"
          placeholder="Digite o nome do orientador"
          type="text"
          value={form.name}
          handleChange={handleChange}
        />
        {errors.name && (
          <p className="text-danger text-sm">{errors.name}</p>
        )}

        <Input
          label="Email"
          name="email"
          placeholder="Digite o email"
          type="email"
          value={form.email}
          handleChange={handleChange}
        />
        {errors.email && (
          <p className="text-danger text-sm">{errors.email}</p>
        )}

        <Input
          label="Senha"
          name="password"
          placeholder="********"
          type="password"
          value={form.password}
          handleChange={handleChange}
        />
        {errors.password && (
          <p className="text-danger text-sm">{errors.password}</p>
        )}

        <Input
          label="Confirmar senha"
          name="confirmPassword"
          placeholder="********"
          type="password"
          value={form.confirmPassword}
          handleChange={handleChange}
        />
        {errors.confirmPassword && (
          <p className="text-danger text-sm">{errors.confirmPassword}</p>
        )}

        <label className="flex gap-2 text-muted">
          <input
            type="checkbox"
            name="confirmData"
            checked={form.confirmData}
            onChange={handleChange}
          />
          Confirmo que os dados estão corretos
        </label>
        {errors.confirmData && (
          <p className="text-danger text-sm">{errors.confirmData}</p>
        )}

        {registerError && (
          <p className="text-danger text-sm">{registerError}</p>
        )}
      </Form>
    </div>
  );
};

export default RegisterAdvisor;
