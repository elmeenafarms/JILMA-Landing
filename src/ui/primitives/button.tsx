import { cn } from "~/lib/cn";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'agroPrimary' | 'agroSecondary' | 'outline' | 'ghost';
  size?: 'default' | 'sm' | 'lg' | 'xl' | 'icon';
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

export function Button({
  children,
  className,
  variant = 'default',
  size = 'default',
  loading = false,
  leftIcon,
  rightIcon,
  fullWidth = false,
  disabled,
  ...props
}: ButtonProps) {
  const baseClasses = "inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-medium ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#39b54a] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]";
  
  const variants = {
    default: "bg-[#39b54a] text-white shadow-sm hover:bg-[#2f9c3e] hover:shadow-md border-2 border-[#39b54a]/20",
    agroPrimary: "bg-[#39b54a] text-white shadow-sm hover:bg-[#2f9c3e] hover:shadow-lg border-2 border-[#39b54a]/20",
    agroSecondary: "bg-[#8cc63f] text-white shadow-sm hover:bg-[#7ab036] hover:shadow-lg",
    outline: "border-2 border-[#8cc63f] bg-transparent text-[#39b54a] hover:bg-[#efe1d1]/20 hover:border-[#39b54a]",
    ghost: "text-[#39b54a] hover:bg-[#efe1d1]/50 hover:text-[#2f9c3e]",
  };
  
  const sizes = {
    default: "h-10 px-4 py-2",
    sm: "h-9 rounded-md px-3",
    lg: "h-12 rounded-xl px-8 text-base font-semibold",
    xl: "h-14 rounded-xl px-10 text-lg font-bold",
    icon: "h-10 w-10 p-0",
  };

  return (
    <button
      className={cn(
        baseClasses,
        variants[variant],
        sizes[size],
        fullWidth && "w-full",
        className
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <>
          <svg className="animate-spin h-4 w-4 mr-2" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          {children}
        </>
      ) : (
        <>
          {leftIcon && <span className={cn("inline-flex items-center", children ? "mr-2" : "")}>{leftIcon}</span>}
          {children}
          {rightIcon && <span className={cn("inline-flex items-center", children ? "ml-2" : "")}>{rightIcon}</span>}
        </>
      )}
    </button>
  );
}