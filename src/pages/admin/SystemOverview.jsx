import { useEffect, useState } from "react";
import AdminLayout from "../../components/admin/AdmimLayout.jsx";
import SystemStatCard from "../../components/admin/SystemStatCard.jsx";

import { useApiRequest } from "../../hooks/useApiRequest.js";
import { getEventStats, getProjectStats } from "../../services/adminService.js";
import EventQuickView from "../../components/admin/EventQuickView.jsx";
import ProjectQuickView from "../../components/admin/ProjectQuickView.jsx";
import AdvisorsQuickView from "../../components/admin/AdvisorQuickView.jsx";


const SystemOverview = () => {

  const [eventStats, setEventStats] = useState({ 
    eventCount: 0 
  });

  const [projectStats, setProjectStats] = useState({
    approved: 0,
    pending: 0,
    rejected: 0
  });

  const {
    execute: executeEventStats,
    loading: eventStatsLoading,
    error: eventStatsError
  } = useApiRequest();

  const {
    execute: exucuteProjectStats,
    loading: projectStatsLoading,
    error: projectStatsError
  } = useApiRequest();

  useEffect(() => {
    const controller = new AbortController();

    const fetchStatsData = async () => {
      const [eventResult, projectResult] = await Promise.allSettled([
        executeEventStats(() => getEventStats(controller.signal)),
        exucuteProjectStats(() => getProjectStats(controller.signal))
      ]);

      if (controller.signal.aborted) return;

      if (eventResult.status === "fulfilled") {
        setEventStats(eventResult.value);
      }

      if (projectResult.status === "fulfilled") {
        setProjectStats(projectResult.value);
      }
    };

    fetchStatsData();

    return () => controller.abort();
  }, [executeEventStats, exucuteProjectStats]);

  return(
    <AdminLayout 
      breadcrumb="visão geral" 
      title="Visão geral" 
      description="Veja as estatísticas da ExporFersa e gerencie eventos e projetos." 
    >
      <div className="w-full flex flex-row gap-4">
        <SystemStatCard 
          title="Eventos" 
          description="Total de eventos cadastrados"
          loading={eventStatsLoading}
          error={eventStatsError}
          emptyMessage={"Nenhum evento cadastrado"}
          stat={eventStats.eventCount}
        />

        <SystemStatCard 
          title="Projetos aprovados" 
          loading={projectStatsLoading}
          error={projectStatsError}
          emptyMessage="Nenhum projeto aprovado"
          stat={projectStats.approved}
        />

        <SystemStatCard 
          title="Projetos Rejeitados" 
          loading={projectStatsLoading}
          error={projectStatsError}
          emptyMessage="Nenhum projeto rejeitado"
          stat={projectStats.rejected}
        />

        <SystemStatCard 
          title="Projetos pendentes"
          loading={projectStatsLoading}
          error={projectStatsError}
          emptyMessage="Nenhum projeto pendente"
          stat={projectStats.pending}
        />

      </div>

      <h2 className="font-semibold text-2xl text-primary">Visualização da plataforma</h2>
      <div className="w-full gap-4 flex flex-col">
        <EventQuickView />
        <ProjectQuickView />
        <AdvisorsQuickView />
      </div>
    </AdminLayout>
  );
}

export default SystemOverview;
