export function Materials() {
  return (
    <defs>
      <linearGradient id="packet-trail">
        <stop stopColor="#1676b6" stopOpacity="0" />
        <stop offset="1" stopColor="#0d7487" stopOpacity=".85" />
      </linearGradient>
      <radialGradient id="packet-halo">
        <stop stopColor="#0d7487" stopOpacity=".65" />
        <stop offset="1" stopColor="#1676b6" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="neb">
        <stop stopColor="#2291d3" stopOpacity=".58" />
        <stop offset=".43" stopColor="#f6f8f9" stopOpacity=".5" />
        <stop offset="1" stopColor="#f6f7f9" stopOpacity="0" />
      </radialGradient>
      <linearGradient
        id="metal"
        x2="1"
        y2="1"
        gradientUnits="objectBoundingBox"
      >
        <stop stopColor="#0d8787" />
        <stop offset=".16" stopColor="#1694b6" />
        <stop offset=".32" stopColor="#2292d3" />
        <stop offset=".53" stopColor="#1692b6" />
        <stop offset=".8" stopColor="#227ed3" />
        <stop offset="1" stopColor="#169fb6" />
      </linearGradient>
      <linearGradient id="glass" x2="1" y2="1">
        <stop stopColor="#2291d3" />
        <stop offset=".5" stopColor="#f6f8f9" />
        <stop offset="1" stopColor="#f6f7f9" />
      </linearGradient>
      <linearGradient id="x" x2=".9" y2="1">
        <stop stopColor="#0d8787" />
        <stop offset=".4" stopColor="#0d7d87" />
        <stop offset="1" stopColor="#1683b6" />
      </linearGradient>
      <filter id="blur" x="-300%" y="-300%" width="700%" height="700%">
        <feGaussianBlur stdDeviation="6" />
      </filter>
      <filter id="shine">
        <feGaussianBlur stdDeviation="19" />
      </filter>
      <pattern id="grid" width="58" height="58" patternUnits="userSpaceOnUse">
        <path d="M58 0H0V58" stroke="#167cb6" fill="none" opacity=".052" />
      </pattern>
    </defs>
  );
}
