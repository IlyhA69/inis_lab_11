// Превью статей: имя файла → адрес после сборки.
const files = import.meta.glob('../assets/previews/*.webp', {
  eager: true,
  import: 'default',
});

export function previewUrl(name) {
  return files[`../assets/previews/${name}`];
}
