export const CARD_COLOR_PALETTE = [
  { label: 'Roxo', value: '#820ad1', deep: '#5b0696' },
  { label: 'Laranja', value: '#ec7000', deep: '#c25100' },
  { label: 'Âmbar', value: '#ff7a00', deep: '#d45800' },
  { label: 'Grafite', value: '#1f2937', deep: '#0f172a' },
  { label: 'Vermelho', value: '#cc0000', deep: '#990000' },
  { label: 'Índigo', value: '#4f46e5', deep: '#3730a3' },
  { label: 'Verde', value: '#059669', deep: '#047857' },
  { label: 'Azul', value: '#0284c7', deep: '#0369a1' },
] as const;

export function getCardPalette(color: string) {
  return (
    CARD_COLOR_PALETTE.find((item) => item.value.toLowerCase() === color.toLowerCase()) ??
    CARD_COLOR_PALETTE[5]
  );
}
