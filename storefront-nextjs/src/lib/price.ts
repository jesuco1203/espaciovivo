/**
 * Reglas de precio del catálogo.
 *
 * La base trae piezas cargadas sin precio o con un valor de relleno
 * (`S/ 1.00`), que en pantalla se lee como una oferta absurda. Todo lo que
 * esté por debajo del umbral se trata como "sin precio": la ficha muestra
 * "Consultar precio" y el JSON-LD emite Service en lugar de un Product con
 * una oferta falsa.
 */

export const MIN_VALID_PRICE = 10;

export function usablePrices(
  variants: { price: number }[] | null | undefined,
): number[] {
  return (variants ?? [])
    .map((variant) => Number(variant.price))
    .filter((price) => Number.isFinite(price) && price >= MIN_VALID_PRICE);
}

export function lowestPrice(
  variants: { price: number }[] | null | undefined,
): number | null {
  const prices = usablePrices(variants);
  return prices.length > 0 ? Math.min(...prices) : null;
}
