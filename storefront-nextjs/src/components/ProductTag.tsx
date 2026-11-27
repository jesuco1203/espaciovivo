"use client";

interface ProductTagProps {
  tag: string;
}

export default function ProductTag({ tag }: ProductTagProps) {
  const getTagInfo = (tagName: string) => {
    const lowerCaseTag = tagName.toLowerCase();
    switch (lowerCaseTag) {
      case "a medida":
        // El sello "Fabricado a medida" ya se muestra en todas las piezas.
        return null;
      case "15% dcto":
        return { color: "bg-blue-500", text: tagName };
      case "producto nuevo":
        return { color: "bg-blue-500", text: "Producto Nuevo" };
      default:
        return { color: "bg-red-500", text: tagName };
    }
  };

  const info = getTagInfo(tag);
  if (!info) return null;
  const { color: colorClass, text: displayText } = info;

  return (
    <div
      className={`absolute top-2 right-2 text-white text-xs font-bold px-2 py-1 rounded-full ${colorClass}`}
    >
      {displayText}
    </div>
  );
}
