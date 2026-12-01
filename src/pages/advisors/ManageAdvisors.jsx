import { NavLink, useLocation } from "react-router-dom";
import { User } from "lucide-react"
import { useEffect, useState } from "react";

import Button from "../../components/UI/Button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/UI/select.jsx";
import AdminLayout from "../../components/admin/AdmimLayout";

import { useApiRequest } from "../../hooks/useApiRequest";
import { getUsers } from "../../services/adminService";
import RequestState from "../../components/UI/RequestState";
import Card from "../../components/UI/Card.jsx";
import { getImageUrl } from "../../utils/getImageUrl.js";

const roleFilters = {
  Todos: null,
  Administradores: "ADMIN",
  Acadêmicos: "USER",
  Visitantes: "GUEST"
};

const ManageAdvisors = () => {

  const options = Object.keys(roleFilters);

  const { state } = useLocation();

  const [users, setUsers] = useState([]);
  const [status, setStatus] = useState("Todos");

  const {
    execute: executeGetUsers,
    loading: usersLoading,
    error: usersError
  } = useApiRequest();

  useEffect(() => {
    const controller = new AbortController();

    const fetchData = async () => {
      const [usersResult] = await Promise.allSettled(
        [executeGetUsers(() => getUsers(controller.signal))]
      );

      if (controller.signal.aborted) return;

      if (usersResult.status === "fulfilled") {
        setUsers(usersResult.value);
      }
    }
    
    fetchData();
    
    return () => controller.abort();
    
  }, [status, executeGetUsers]);
  
  const filteredUsers = status === "Todos" ? users : users.filter((user) => user.role === roleFilters[status]);


  return (
    <AdminLayout breadcrumb="Orientadores" title="Gerenciar orientadores" description="Veja os usuários e cadastre novos orientadores">
      <section className="flex flex-col gap-4 mb-5">
        <NavLink to={"/admin/orientadores/cadastrar"}>
          <Button value="Cadastrar orientador" type="primary" />
        </NavLink>
        {state?.registered && <p className="text-success text-sm">O orientador foi cadastrado.</p>}
      </section>
      <div className="w-full flex flex-col items-stretch gap-4 p-4">
        <Select items={options} onValueChange={(value) => setStatus(value)} defaultValue={options[0]}>
        <SelectTrigger className={"w-1/4"}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent className="bg-white items-center">
          {options.map((option) => (
            <SelectItem key={option} value={option}>
              {option}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
        <RequestState
          loading={usersLoading}
          error={usersError}
          empty={filteredUsers.length === 0 && "Nenhum usuário encontrado"}
        >
        {filteredUsers.map((user) => (
          <Card key={user.id} width="full">
            <div className="flex items-center">
              {user.imageURL ?
              <div className="w-16 mr-4 rounded-md flex items-center overflow-hidden">
                <img src={getImageUrl(user.imageURL)} className="object-fill"/>
              </div> 
              : 
              <User className="w-16 h-12 p-2 rounded-md bg-secondary-100 text-secondary mr-4" />
              }
              <div>
                <p className="font-bold">{user.username}</p>
                <p className="text-muted">{user.email}</p>
              </div>
            </div>
          </Card>
        ))}
        </RequestState>
      </div>
    </AdminLayout>
  )
}

export default ManageAdvisors;