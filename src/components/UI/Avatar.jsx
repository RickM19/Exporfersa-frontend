import { useState } from "react";

const Avatar = ({ src, alt = "" }) => {
  const [failedSrc, setFailedSrc] = useState(null);

  return (
    <div className="size-24 rounded-full overflow-hidden bg-border">
      {src && src !== failedSrc ? (
        <img
          src={src}
          alt={alt}
          className="size-full object-cover"
          onError={() => setFailedSrc(src)}
        />
      ) : (
        <svg viewBox="0 0 100 100" className="fill-white">
          <circle cx="50" cy="38" r="18" />
          <ellipse cx="50" cy="95" rx="34" ry="30" />
        </svg>
      )}
    </div>
  );
};

export default Avatar;
