export const studioAddress =
  "2nd Floor, Zia Complex, Hubbi Colony, Soura, Srinagar, Jammu & Kashmir 190018";

export const studioLandmark =
  "Above Kashmir Trout and behind Soura Police Station";

const mapQuery = encodeURIComponent("ArchiDesigns Engineers & Architects");
const mapCenter = encodeURIComponent("34.1367877,74.8065934");

export const getStudioMapUrl = (zoom) =>
  `https://maps.google.com/maps?q=${mapQuery}&ll=${mapCenter}&z=${zoom}&output=embed`;

export const studioDirectionsUrl =
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent("ArchiDesigns Engineers & Architects")}&destination_place_id=ChIJK7ga8RuF4TgRc3It7gaI02k`;
