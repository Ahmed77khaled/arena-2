export function Materials() {
  return (
    <defs>
      <linearGradient id="packet-trail">
        <stop stopColor="#34a9f6" stopOpacity="0" />
        <stop offset="1" stopColor="#99efff" stopOpacity=".85" />
      </linearGradient>
      <radialGradient id="packet-halo">
        <stop stopColor="#99efff" stopOpacity=".65" />
        <stop offset="1" stopColor="#34a9f6" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="neb">
        <stop stopColor="#0869a2" stopOpacity=".58" />
        <stop offset=".43" stopColor="#034572" stopOpacity=".5" />
        <stop offset="1" stopColor="#031222" stopOpacity="0" />
      </radialGradient>
      <linearGradient
        id="metal"
        x2="1"
        y2="1"
        gradientUnits="objectBoundingBox"
      >
        <stop stopColor="#b3ffff" />
        <stop offset=".16" stopColor="#57dcff" />
        <stop offset=".32" stopColor="#0e73ad" />
        <stop offset=".53" stopColor="#58daff" />
        <stop offset=".8" stopColor="#166dbe" />
        <stop offset="1" stopColor="#6beaff" />
      </linearGradient>
      <linearGradient id="glass" x2="1" y2="1">
        <stop stopColor="#14689a" />
        <stop offset=".5" stopColor="#083655" />
        <stop offset="1" stopColor="#061d38" />
      </linearGradient>
      <linearGradient id="x" x2=".9" y2="1">
        <stop stopColor="#e3ffff" />
        <stop offset=".4" stopColor="#86f5ff" />
        <stop offset="1" stopColor="#1bb7ff" />
      </linearGradient>
      <filter id="blur" x="-300%" y="-300%" width="700%" height="700%">
        <feGaussianBlur stdDeviation="6" />
      </filter>
      <filter id="shine">
        <feGaussianBlur stdDeviation="19" />
      </filter>
      <pattern id="grid" width="58" height="58" patternUnits="userSpaceOnUse">
        <path d="M58 0H0V58" stroke="#53b8f1" fill="none" opacity=".052" />
      </pattern>
    </defs>
  );
}
