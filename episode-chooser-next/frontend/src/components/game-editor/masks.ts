function roman(value: number) {
  let n = value,
    result = ''
  for (const [amount, letters] of [
    [100, 'C'],
    [90, 'XC'],
    [50, 'L'],
    [40, 'XL'],
    [10, 'X'],
    [9, 'IX'],
    [5, 'V'],
    [4, 'IV'],
    [1, 'I'],
  ] as const) {
    while (n >= amount) {
      n -= amount
      result += letters
    }
  }
  return result
}
type Mask = { label: string; apply: (name: string, text: string, index: number) => string }
function serial(name: string, index: number, latin = false) {
  return index ? name + ' ' + (latin ? roman(index + 1) : index + 1) : name
}
export const masks = [
  { label: 'Серия: часть', apply: (n, t) => n + ': ' + t },
  { label: 'Серия часть', apply: (n, t) => n + ' ' + t },
  { label: 'Часть серия', apply: (n, t) => t + ' ' + n },
  { label: 'Серия 2', apply: (n, _t, i) => serial(n, i) },
  { label: 'Серия 2: часть', apply: (n, t, i) => serial(n, i) + ': ' + t },
  { label: 'Серия II', apply: (n, _t, i) => serial(n, i, true) },
  { label: 'Серия II: часть', apply: (n, t, i) => serial(n, i, true) + ': ' + t },
] satisfies Mask[]
