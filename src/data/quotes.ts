import type { Locale } from '@/locales/types'

export interface Quote {
  lines: string[]
  source: string
}

export const quotes: Record<Locale, Quote[]> = {
  'zh-CN': [
    { lines: ['行到水穷处，', '坐看云起时。'], source: '王维《终南别业》' },
    { lines: ['采菊东篱下，', '悠然见南山。'], source: '陶渊明《饮酒》' },
    { lines: ['晚来天欲雪，', '能饮一杯无？'], source: '白居易《问刘十九》' },
    { lines: ['人生如逆旅，', '我亦是行人。'], source: '苏轼《临江仙》' },
    { lines: ['山重水复疑无路，', '柳暗花明又一村。'], source: '陆游《游山西村》' },
    { lines: ['此心安处是吾乡。'], source: '苏轼《定风波》' },
    { lines: ['独与天地精神往来。'], source: '《庄子·天下》' },
  ],
  'zh-TW': [
    { lines: ['行到水窮處，', '坐看雲起時。'], source: '王維《終南別業》' },
    { lines: ['採菊東籬下，', '悠然見南山。'], source: '陶淵明《飲酒》' },
    { lines: ['晚來天欲雪，', '能飲一杯無？'], source: '白居易《問劉十九》' },
    { lines: ['人生如逆旅，', '我亦是行人。'], source: '蘇軾《臨江仙》' },
    { lines: ['山重水複疑無路，', '柳暗花明又一村。'], source: '陸游《遊山西村》' },
    { lines: ['此心安處是吾鄉。'], source: '蘇軾《定風波》' },
    { lines: ['獨與天地精神往來。'], source: '《莊子·天下》' },
  ],
  ja: [
    {
      lines: ['ゆく河の流れは絶えずして、', 'しかももとの水にあらず。'],
      source: '鴨長明『方丈記』',
    },
    { lines: ['古池や', '蛙飛びこむ', '水の音'], source: '松尾芭蕉' },
    { lines: ['閑さや', '岩にしみ入る', '蝉の声'], source: '松尾芭蕉' },
    { lines: ['春はあけぼの。'], source: '清少納言『枕草子』' },
    { lines: ['為せば成る、', '為さねば成らぬ', '何事も。'], source: '上杉鷹山' },
    { lines: ['人間万事塞翁が馬。'], source: '『淮南子』' },
    {
      lines: ['花は盛りに、', '月は隈なきをのみ', '見るものかは。'],
      source: '吉田兼好『徒然草』',
    },
  ],
  en: [
    {
      lines: ['Not all those', 'who wander are lost.'],
      source: 'J.R.R. Tolkien',
    },
    {
      lines: ['Adopt the pace of nature:', 'her secret is patience.'],
      source: 'Ralph Waldo Emerson',
    },
    {
      lines: ['To travel hopefully is', 'a better thing than to arrive.'],
      source: 'Robert Louis Stevenson',
    },
    {
      lines: ['The mountains are calling', 'and I must go.'],
      source: 'John Muir',
    },
    { lines: ['This too shall pass.'], source: 'Persian proverb' },
    {
      lines: ['Stay hungry, stay foolish.'],
      source: 'Whole Earth Catalog / Steve Jobs',
    },
    {
      lines: ['Our life is frittered away', 'by detail.', 'Simplify, simplify.'],
      source: 'Henry David Thoreau',
    },
  ],
}
