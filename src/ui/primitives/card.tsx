import { cn } from "~/lib/cn"; 

// Card Component
export function Card({ children, className, hoverEffect = false }: { children: React.ReactNode; className?: string; hoverEffect?: boolean }) {
  return (
    <div className={cn(
      "rounded-2xl border border-[#efe1d1]/50 bg-white shadow-sm transition-all duration-300",
      hoverEffect && "hover:shadow-lg hover:-translate-y-0.5 hover:border-[#8cc63f]/50",
      className
    )}>
      {children}
    </div>
  );
}

// CardHeader Component
export function CardHeader({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("flex flex-col space-y-1.5 p-6", className)}>{children}</div>;
}

// CardContent Component
export function CardContent({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("p-6 pt-0", className)}>{children}</div>;
}

// CardTitle Component
export function CardTitle({ children, className }: { children: React.ReactNode; className?: string }) {
  return <h3 className={cn("text-xl font-semibold leading-none tracking-tight text-gray-900", className)}>{children}</h3>;
}

// CardDescription Component
export function CardDescription({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn("text-sm text-gray-600", className)}>{children}</p>;
}