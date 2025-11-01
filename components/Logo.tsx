interface LogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  showText?: boolean;
  className?: string;
}

export default function Logo({ size = "md", showText = true, className = "" }: LogoProps) {
  const sizeClasses = {
    sm: { container: "w-8 h-8", text: "text-lg", icon: "w-6 h-6", t: "text-xl" },
    md: { container: "w-12 h-12", text: "text-2xl", icon: "w-8 h-8", t: "text-3xl" },
    lg: { container: "w-16 h-16", text: "text-3xl", icon: "w-12 h-12", t: "text-4xl" },
    xl: { container: "w-32 h-32", text: "text-6xl", icon: "w-24 h-24", t: "text-7xl" },
  };

  const classes = sizeClasses[size];

  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      <div className="relative">
        <div className={`${classes.container} flex items-center justify-center`}>
          <span className={`${classes.t} font-bold text-trellis-brown`}>T</span>
          <div className={`absolute -bottom-1 -right-2 ${classes.icon} opacity-75`}>
            <svg viewBox="0 0 100 100" className="w-full h-full text-trellis-green">
              <path 
                d="M20 80 Q30 70 35 60 Q40 50 45 45 Q50 40 55 35 Q60 30 65 25" 
                stroke="currentColor" 
                strokeWidth={size === "xl" ? "2.5" : "2"} 
                fill="none" 
                strokeLinecap="round"
              />
              <circle cx="35" cy="60" r={size === "xl" ? "4" : "3"} fill="currentColor"/>
              <circle cx="45" cy="45" r={size === "xl" ? "4" : "3"} fill="currentColor"/>
              <circle cx="55" cy="35" r={size === "xl" ? "4" : "3"} fill="currentColor"/>
              <circle cx="65" cy="25" r={size === "xl" ? "5" : "4"} fill="currentColor"/>
            </svg>
          </div>
        </div>
      </div>
      {showText && (
        <span className={`${classes.text} font-semibold text-trellis-green`}>rellis</span>
      )}
    </div>
  );
}
