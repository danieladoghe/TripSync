export default function Logo({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="TripSync logo"
      className="text-blue-600"
    >
      <defs>
        <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#60a5fa" />
        </linearGradient>
      </defs>
      <path fill="url(#g)" d="M12 2c5.523 0 10 4.477 10 10 0 1.71-.437 3.319-1.205 4.729l.666 3.737a1 1 0 0 1-1.183 1.163l-3.744-.665A9.956 9.956 0 0 1 12 22C6.477 22 2 17.523 2 12S6.477 2 12 2Zm0 3a7 7 0 1 0 0 14c1.22 0 2.37-.304 3.37-.84l.245-.131 2.25.4-.4-2.25.131-.245A6.98 6.98 0 0 0 19 12a7 7 0 0 0-7-7Zm0 3a1 1 0 0 1 .993.883L13 9v2h2a1 1 0 0 1 .117 1.993L15 13h-2v2a1 1 0 0 1-1.993.117L11 15v-2H9a1 1 0 0 1-.117-1.993L9 11h2V9a1 1 0 0 1 1-1Z"/>
    </svg>
  );
}


