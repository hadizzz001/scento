import { cldUrl } from "../app/lib/cloudinary";

// Same URL as the navbar logo, so it is downloaded once
const LOGO_URL = cldUrl(
  "https://res.cloudinary.com/dciku5di2/image/upload/v1753716404/logo_hwwyis.webp",
  300
);

// Full-screen logo splash. The fade-out lives in globals.css (.site-splash), so it starts
// with the first paint instead of waiting for JavaScript to load.
const SLoader = () => (
  <div className="site-splash" aria-hidden="true">
    <img src={LOGO_URL} alt="" width={96} height={96} />
  </div>
);

export default SLoader;
