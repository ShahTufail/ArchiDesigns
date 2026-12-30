import { ArrowUpRight, MapPin } from "lucide-react";
import { studioDirectionsUrl, studioMapUrl } from "../location";

function LocationMap() {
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
        src={studioMapUrl}
        loading="lazy"
        referrerPolicy="no-referrer"
      />
    </div>
  );
}

export default LocationMap;
