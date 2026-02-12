interface TechSpecsProps {
  specs: { key: string; value: string }[];
}

const TechSpecs = ({ specs }: TechSpecsProps) => {
  return (
    <section className="container mx-auto px-4 pb-16">
      <h2 className="text-2xl font-bold text-heading mb-6">Technical Specifications</h2>
      <div className="grid sm:grid-cols-2 gap-x-8 gap-y-4 rounded-2xl border border-border bg-card p-6 md:p-8">
        {specs.map((spec) => (
          <div
            key={spec.key}
            className="flex justify-between items-baseline gap-4 py-3 border-b border-border last:border-0"
          >
            <span className="text-sm text-muted-foreground">{spec.key}</span>
            <span className="text-sm font-semibold text-heading text-right">{spec.value}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TechSpecs;
