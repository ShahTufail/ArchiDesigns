import { useState } from "react";

function MediaImage({
  alt,
  className = "",
  fetchPriority,
  loading = "lazy",
  rootRef,
  src,
}) {
  const [status, setStatus] = useState("loading");

  return (
    <div
      ref={rootRef}
      className={`media-image ${className} media-image-${status}`}
      aria-busy={status === "loading"}
    >
      {status === "loading" && (
        <span className="media-image-skeleton" aria-hidden="true" />
      )}
      {status === "error" && (
        <span className="media-image-error" role="status">
          Image unavailable
        </span>
      )}
      <img
        src={src}
        alt={alt}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding="async"
        onLoad={() => setStatus("loaded")}
        onError={() => setStatus("error")}
      />
    </div>
  );
}

export default MediaImage;
