/**
 * Sello de fabricación a medida.
 *
 * Se muestra en todas las piezas del catálogo para reforzar el mensaje de
 * "fabricantes": la pieza se hace con las medidas y el acabado del cliente.
 */
export default function MadeToMeasureBadge({
  size = "card",
}: {
  size?: "card" | "detail";
}) {
  const base =
    "inline-flex items-center gap-1.5 rounded-full border border-[#B08D57]/45 bg-[#1A1A1A] font-semibold uppercase text-[#E4D2AE] shadow-sm";
  const sizing =
    size === "detail"
      ? "px-4 py-2 text-[11px] tracking-[0.16em]"
      : "px-2.5 py-1 text-[9px] tracking-[0.12em]";

  return (
    <span className={`${base} ${sizing}`}>
      <span
        aria-hidden="true"
        className="inline-block h-1.5 w-1.5 rounded-full bg-[#B08D57]"
      />
      Fabricado a medida
    </span>
  );
}
