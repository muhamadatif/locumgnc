type ProcessStep = { title: string; description: string };

export function ProcessSteps({ steps }: { steps: readonly ProcessStep[] }) {
  return (
    <div className="process-grid">
      {steps.map((step, index) => (
        <div className="process-step" key={step.title}>
          <div className="step-no" aria-hidden="true">
            {index + 1}
          </div>
          <h3>{step.title}</h3>
          <p>{step.description}</p>
        </div>
      ))}
    </div>
  );
}
