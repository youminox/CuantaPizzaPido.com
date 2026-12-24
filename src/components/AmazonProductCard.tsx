import AmazonButton from "@/components/AmazonButton";
import type { AmazonProductRecommendation } from "@/lib/amazon";

export default function AmazonProductCard({
  product,
  compact = false,
}: {
  product: AmazonProductRecommendation;
  compact?: boolean;
}) {
  return (
    <div className="juno-card flex h-full flex-col justify-between p-5 sm:p-6">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full bg-[#F6ECE4] px-3 py-1 font-mono text-[11px] font-bold text-[#4A2618]">
            {product.badge}
          </span>
          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#7C5B48]">
            Afiliado Amazon ES · US
          </span>
        </div>

        <h3 className="mt-3 font-display text-lg font-extrabold leading-snug text-[#4A2618]">
          {product.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#5A3E2E]">{product.subtitle}</p>

        {!compact && product.features?.length > 0 && (
          <ul className="mt-4 space-y-1.5 border-t border-[#EFE1D4] pt-3 text-xs leading-relaxed text-[#5A3E2E]">
            {product.features.map((feat) => (
              <li key={feat} className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D94E34]" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#EFE1D4] pt-4">
        <AmazonButton
          queryES={product.queryES}
          queryUS={product.queryUS}
          asinES={product.asinES}
          asinUS={product.asinUS}
          label={product.ctaLabel || "Ver en Amazon"}
          compact={compact}
          showRegionToggle={!compact}
        />
      </div>
    </div>
  );
}
