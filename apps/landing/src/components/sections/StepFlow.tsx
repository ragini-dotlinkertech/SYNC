export interface StepItem {
  title: string;
  description: string;
}

interface StepFlowProps {
  steps: StepItem[];
}

/** Shared numbered step-sequence visual used by "How It Works" and the Synk Check booking flow preview. */
export function StepFlow({ steps }: StepFlowProps) {
  return (
    <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, index) => (
        <li key={step.title} className="surface relative flex flex-col gap-2 p-5">
          <div className="flex items-center gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
              {index + 1}
            </span>
            {index < steps.length - 1 ? (
              <span
                aria-hidden
                className="hidden h-px flex-1 bg-border sm:block lg:hidden xl:block"
              />
            ) : null}
          </div>
          <h3 className="card-title text-foreground">{step.title}</h3>
          <p className="text-sm text-muted-foreground">{step.description}</p>
        </li>
      ))}
    </ol>
  );
}
