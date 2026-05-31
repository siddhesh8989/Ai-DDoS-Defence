packages:
  "recharts": "For rendering real-time traffic and IP distribution charts"
  "framer-motion": "For sleek page transitions and pulsing live indicators"
  "date-fns": "For formatting log timestamps and durations"
  "clsx": "For conditional class names"
  "tailwind-merge": "For merging tailwind classes safely"

images:
  - path: "artifacts/ddos-detector/public/images/cyber-bg.png"
    description: "Subtle dark abstract cybersecurity network mesh background, dark deep blue and black with faint cyan glowing nodes, very low opacity, sleek and professional"
    aspect_ratio: "16:9"

notes:
  - "The app runs entirely in dark mode by default to fit the cybersecurity terminal aesthetic."
  - "React Query hooks are imported directly from @workspace/api-client-react as requested."
  - "Auto-refresh is implemented using TanStack Query's refetchInterval set to 2000ms for live data endpoints."
