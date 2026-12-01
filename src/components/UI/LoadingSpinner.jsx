import { Loader2 } from "lucide-react";

const LoadingSpinner = ({ size = 20, className = "" }) => {
  return (
    <div className="flex items-center justify-center mr-2">
      <Loader2
        size={size}
        className={`animate-spin text-primary ${className}`}
      />
    </div>
  );
};

export default LoadingSpinner;
