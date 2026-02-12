import { Package } from "lucide-react";

interface AccessoriesProps {
  accessories: { name: string; quantity: string; description: string }[];
}

const Accessories = ({ accessories }: AccessoriesProps) => {
  return (
    <section className="container mx-auto px-4 pb-16">
      <h2 className="text-2xl font-bold text-heading mb-6">Standard Accessories</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {accessories.map((acc) => (
          <div
            key={acc.name}
            className="flex items-start gap-4 rounded-xl border border-border bg-card p-5"
          >
            <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center shrink-0">
              <Package className="h-5 w-5 text-primary" strokeWidth={1.5} />
            </div>
            <div>
              <p className="font-semibold text-heading text-sm">{acc.name}</p>
              <p className="text-xs text-muted-foreground mt-0.5">Qty: {acc.quantity}</p>
              <p className="text-xs text-muted-foreground mt-1">{acc.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Accessories;
