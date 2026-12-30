import { ArrowUpRight, MapPin } from "lucide-react";
import { getStudioMapUrl, studioDirectionsUrl } from "../location";

function LocationMap({ zoom = 15 }) {
  return (
    <div className="map-panel">
      <div className="map-label">
        <strong>ArchiDesigns</strong>
        <span>Soura · Srinagar · Jammu &amp; Kashmir</span>
        <a href={studioDirectionsUrl} target="_blank" rel="noopener noreferrer">
          Get directions <ArrowUpRight size={13} />
        </a>
      </div>
      <div
        className="map-marker"
        role="img"
        aria-label="ArchiDesigns pin at Zia Complex, Soura, Srinagar"
      >
        <span>ArchiDesigns</span>
        <MapPin className="map-marker-icon" size={38} aria-hidden="true" />
      </div>
      <iframe
        title="Google Map centered on ArchiDesigns in Soura, Srinagar"
        src={getStudioMapUrl(zoom)}
        loading="lazy"
        referrerPolicy="no-referrer"
      />
    </div>
  );
}

export default LocationMap;
