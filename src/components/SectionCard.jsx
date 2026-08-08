import { cn } from "@/lib/utils";

export default function SectionCard({
  title,
  description,
  action,
  children,
  className,
  bodyClassName,
}) {
  return (
    <section className={cn("card-surface p-5 sm:p-6", className)}>
      {(title || action) && (
        <header className="mb-4 grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
          <div className="min-w-0">
            {title && <h2 className="text-base font-semibold tracking-tight">{title}</h2>}
            {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
          </div>
          {action}
        </header>
      )}
      <div className={bodyClassName}>{children}</div>
    </section>
  );
}
