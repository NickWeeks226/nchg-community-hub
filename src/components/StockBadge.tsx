import type { StockStatus } from "@/data/products";

// Brand palette only: a filled dot for in stock, a hollow ring for limited.
const StockBadge = ({ status, onDark = false }: { status: StockStatus; onDark?: boolean }) => {
  const inStock = status === "in-stock";
  const dot = onDark
    ? inStock ? "bg-primary-foreground" : "border-2 border-primary-foreground"
    : inStock ? "bg-primary" : "border-2 border-primary";
  return (
    <span className="inline-flex items-center gap-2 text-sm whitespace-nowrap">
      <span className={`inline-block w-2.5 h-2.5 rounded-full ${dot}`} aria-hidden="true" />
      {inStock ? "In stock" : "Limited"}
    </span>
  );
};

export default StockBadge;
