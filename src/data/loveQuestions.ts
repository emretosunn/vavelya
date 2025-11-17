export interface LoveQuestion {
  id: string
  question: string
  icon: string
  color: string
}

export const loveQuestions: LoveQuestion[] = [
  {
    id: 'future-love',
    question: 'Aşk hayatım nasıl gelişecek?',
    icon: '💕',
    color: '#FF6B9D',
  },
  {
    id: 'current-relationship',
    question: 'Mevcut ilişkim hakkında ne söylüyor?',
    icon: '💑',
    color: '#FCBAD3',
  },
  {
    id: 'new-love',
    question: 'Yeni bir aşk bulacak mıyım?',
    icon: '✨',
    color: '#FFD93D',
  },
  {
    id: 'soulmate',
    question: 'Ruh eşimi ne zaman bulacağım?',
    icon: '💖',
    color: '#FF6B6B',
  },
  {
    id: 'marriage',
    question: 'Evlilik planlarım hakkında ne diyor?',
    icon: '💍',
    color: '#C7CEE8',
  },
  {
    id: 'reconciliation',
    question: 'Eski sevgilimle barışacak mıyız?',
    icon: '🕊️',
    color: '#95E1D3',
  },
  {
    id: 'emotional-growth',
    question: 'Duygusal gelişimim nasıl olacak?',
    icon: '🌱',
    color: '#98D8C8',
  },
  {
    id: 'romantic-opportunities',
    question: 'Yakın gelecekte romantik fırsatlar var mı?',
    icon: '🌟',
    color: '#FDCB6E',
  },
]

