import { Icon } from "@/components/app/Icon";

/** The top of a console page: icon, small label, title and a plain sentence on what the page is for. */
export function PageHead({ icon, accent = "k-orange", eyebrow, title, children, action }: {
  icon: string; accent?: string; eyebrow?: React.ReactNode; title: React.ReactNode; children?: React.ReactNode; action?: React.ReactNode;
}) {
  return (
    <header className="k-hero flex flex-wrap items-start gap-4">
      <span className={`k-icon ${accent} !h-14 !w-14`}><Icon name={icon} className="h-7 w-7" /></span>
      <div className="min-w-0 flex-1">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="display-lg mt-1">{title}</h1>
        {children && <div className="mt-2 max-w-3xl text-muted">{children}</div>}
      </div>
      {action && <div className="flex flex-wrap items-center gap-3 self-center">{action}</div>}
    </header>
  );
}

/** A section heading with a one-line note under it saying what the section is for. */
export function SectionHead({ id, icon, accent = "k-blue", title, hint, action, className = "" }: {
  id: string; icon: string; accent?: string; title: React.ReactNode; hint: React.ReactNode; action?: React.ReactNode; className?: string;
}) {
  return (
    <div className={`flex flex-wrap items-start gap-3 ${className}`}>
      <span className={`k-icon ${accent}`}><Icon name={icon} className="h-5 w-5" /></span>
      <div className="min-w-0 flex-1">
        <h2 id={id} className="text-xl font-bold">{title}</h2>
        <p className="k-hint">{hint}</p>
      </div>
      {action}
    </div>
  );
}

/** What a list shows when it has nothing in it. */
export function Empty({ icon, children }: { icon: string; children: React.ReactNode }) {
  return <div className="k-empty"><Icon name={icon} className="h-7 w-7" /><p>{children}</p></div>;
}
