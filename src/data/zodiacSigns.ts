export interface ZodiacSign {
  id: string
  name: string
  nameEnglish: string
  dateRange: string
  element: string
  icon: string
  color: string
}

export const zodiacSigns: ZodiacSign[] = [
  {
    id: 'aries',
    name: 'Koç',
    nameEnglish: 'Aries',
    dateRange: '21 Mart - 20 Nisan',
    element: 'Ateş',
    icon: '♈',
    color: '#FF6B6B',
  },
  {
    id: 'taurus',
    name: 'Boğa',
    nameEnglish: 'Taurus',
    dateRange: '21 Nisan - 21 Mayıs',
    element: 'Toprak',
    icon: '♉',
    color: '#4ECDC4',
  },
  {
    id: 'gemini',
    name: 'İkizler',
    nameEnglish: 'Gemini',
    dateRange: '22 Mayıs - 21 Haziran',
    element: 'Hava',
    icon: '♊',
    color: '#FFD93D',
  },
  {
    id: 'cancer',
    name: 'Yengeç',
    nameEnglish: 'Cancer',
    dateRange: '22 Haziran - 22 Temmuz',
    element: 'Su',
    icon: '♋',
    color: '#95E1D3',
  },
  {
    id: 'leo',
    name: 'Aslan',
    nameEnglish: 'Leo',
    dateRange: '23 Temmuz - 22 Ağustos',
    element: 'Ateş',
    icon: '♌',
    color: '#F38181',
  },
  {
    id: 'virgo',
    name: 'Başak',
    nameEnglish: 'Virgo',
    dateRange: '23 Ağustos - 22 Eylül',
    element: 'Toprak',
    icon: '♍',
    color: '#AA96DA',
  },
  {
    id: 'libra',
    name: 'Terazi',
    nameEnglish: 'Libra',
    dateRange: '23 Eylül - 22 Ekim',
    element: 'Hava',
    icon: '♎',
    color: '#FFD93D',
  },
  {
    id: 'scorpio',
    name: 'Akrep',
    nameEnglish: 'Scorpio',
    dateRange: '23 Ekim - 21 Kasım',
    element: 'Su',
    icon: '♏',
    color: '#E17055',
  },
  {
    id: 'sagittarius',
    name: 'Yay',
    nameEnglish: 'Sagittarius',
    dateRange: '22 Kasım - 21 Aralık',
    element: 'Ateş',
    icon: '♐',
    color: '#FFA07A',
  },
  {
    id: 'capricorn',
    name: 'Oğlak',
    nameEnglish: 'Capricorn',
    dateRange: '22 Aralık - 20 Ocak',
    element: 'Toprak',
    icon: '♑',
    color: '#6C5CE7',
  },
  {
    id: 'aquarius',
    name: 'Kova',
    nameEnglish: 'Aquarius',
    dateRange: '21 Ocak - 19 Şubat',
    element: 'Hava',
    icon: '♒',
    color: '#74B9FF',
  },
  {
    id: 'pisces',
    name: 'Balık',
    nameEnglish: 'Pisces',
    dateRange: '20 Şubat - 20 Mart',
    element: 'Su',
    icon: '♓',
    color: '#A29BFE',
  },
]

