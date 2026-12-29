// O numero com a palavra no singular ou no plural (ex.: "1 post", "4 posts").
export function plural(quantidade: number, singular: string, varios: string): string {
  return `${quantidade} ${quantidade === 1 ? singular : varios}`
}
