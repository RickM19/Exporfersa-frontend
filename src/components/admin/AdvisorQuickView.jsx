import { useEffect, useState } from "react";
import Collapse from "../UI/Collapse";
import RequestState from "../UI/RequestState";
import AdvisorsQuickCard from "./AdvisorQuickCard";

import { useApiRequest } from "../../hooks/useApiRequest";
import { getUsers } from "../../services/adminService";
const API_BASE_URL = import.meta.env.VITE_API_URL;

const AdvisorsQuickView = () => {
  const options = ["Todos", "ADMIN", "USER", "GUEST"];

  const [users, setUsers] = useState([]);
  const [status, setStatus] = useState("Todos");
  const [isOpen, setIsOpen] = useState(false);

  const handleChangeStatus = (value) => {
    if (
      value === "ADMIN" ||
      value === "Todos" ||
      value === "USER" ||
      value === "GUEST"
    ) {
      setStatus(value);
    }
  };

  const {
    execute: executeGetUsers,
    loading: usersLoading,
    error: usersError
  } = useApiRequest();

  useEffect(() => {
    if (!isOpen) return;

    const controller = new AbortController();

    const fetchData = async () => {
      const [usersResult] = await Promise.allSettled([
        executeGetUsers(() => getUsers(controller.signal))
      ]);

      if (controller.signal.aborted) return;

      if (usersResult.status === "fulfilled") {
        setUsers(usersResult.value);
      }
    };

    fetchData();

    return () => controller.abort();
  }, [isOpen, status, executeGetUsers]);

  const filteredUsers =
    status === "Todos" ? users : users.filter((user) => user.role === status);

  return (
    <Collapse
      title="Usuários"
      description="Consulte os usuários da plataforma"
      selectOptions={options}
      setOption={handleChangeStatus}
      onToggle={setIsOpen}
    >
      <div className="w-full grid grid-cols-1 md:grid-cols-3 items-stretch gap-8 p-4">
        <RequestState
          loading={usersLoading}
          error={usersError}
          empty={filteredUsers.length === 0 && "Nenhum usuário encontrado"}
        >
          {filteredUsers.map((user) => (
            <AdvisorsQuickCard
              key={user.id}
              image={
                user.imageURL ? `${API_BASE_URL}/images/${user.imageURL}` : null
              }
              {...user}
            />
          ))}
        </RequestState>
      </div>
    </Collapse>
  );
};

export default AdvisorsQuickView;
