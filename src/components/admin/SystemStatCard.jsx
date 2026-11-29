import Card from "../UI/Card";
import RequestState from "../UI/RequestState";

const SystemStatCard = ({title, description, loading, error, emptyMessage, stat}) => {
  return(
    <Card width="w-full" className="border border-border flex flex-col p-6 gap-4">
      <h3 className="font-semibold text-sm text-text-primary">{title}</h3>
      <RequestState
        className="min-h-10"
        loading={loading}
        error={error}
        empty={stat === 0 && emptyMessage}
      >
        <p className="text-4xl font-bold text-primary">{stat}</p>
      </RequestState>
      <p className="text-sm text-text-secondary mt-auto">{description != null ? description : "Sem informações extras"}</p>
    </Card> 
  );
}

export default SystemStatCard;
