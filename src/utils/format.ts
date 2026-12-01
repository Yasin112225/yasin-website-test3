export const indexLabel = (value: number, lang: 'en' | 'fa') =>
  new Intl.NumberFormat(lang === 'fa' ? 'fa-IR' : 'en-US', {
    minimumIntegerDigits: 2,
    useGrouping: false,
  }).format(value)
