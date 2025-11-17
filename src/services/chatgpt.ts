/**
 * ChatGPT API entegrasyonu
 * OpenAI Vision API kullanarak fal yorumları yapar
 */

export interface ReadingRequest {
  images?: string[] // Base64 encoded images (data:image/jpeg;base64,... formatında) - opsiyonel
  userProfile: {
    name: string
    age: number
    relationshipStatus: string
  }
  readingType: 'Kahve Falı' | 'Tarot' | 'Aşk Falı' | 'Yıldız Haritası'
  additionalData?: Record<string, any> // Fal türüne özel ek veriler
}

export interface ReadingResponse {
  interpretation: string
}

export interface DailyHoroscopeResponse {
  message: string
}

// Eski interface'ler (geriye dönük uyumluluk için)
export interface CoffeeReadingRequest {
  images: string[]
  userProfile: {
    name: string
    age: number
    relationshipStatus: string
  }
}

export interface CoffeeReadingResponse {
  interpretation: string
}

/**
 * İlişki durumunu Türkçe'ye çevirir
 */
const getRelationshipStatusLabel = (status: string): string => {
  const labels: Record<string, string> = {
    single: 'Bekar',
    'in-relationship': 'İlişkisi Var',
    married: 'Evli',
    complicated: 'Karmaşık',
  }
  return labels[status] || status
}

/**
 * Genel fal yorumu için ChatGPT'ye istek gönderir
 */
export const sendReadingToChatGPT = async (
  request: ReadingRequest
): Promise<ReadingResponse> => {
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY

  if (!apiKey) {
    throw new Error('OpenAI API key bulunamadı. Lütfen .env dosyasında VITE_OPENAI_API_KEY değişkenini ayarlayın.')
  }

  // Prompt oluştur
  let prompt = ''
  const imageContents: any[] = []

  // Fal türüne göre prompt ve görsel işleme
  switch (request.readingType) {
    case 'Kahve Falı':
      if (request.images && request.images.length > 0) {
        imageContents.push(...request.images.map((img) => ({
          type: 'image_url',
          image_url: { url: img },
        })))
      }
      prompt = `Sen bir kahve falı uzmanısın. Aşağıda ${request.userProfile.name} adında ${request.userProfile.age} yaşında, ${getRelationshipStatusLabel(request.userProfile.relationshipStatus)} bir kişinin kahve falı fotoğraflarını görüyorsun.

Lütfen bu kahve telvesi fotoğraflarını detaylıca incele ve şunları yap:

1. Her fotoğraftaki şekilleri, sembolleri ve çizgileri analiz et
2. Kullanıcının yaşı, ismi ve ilişki durumunu göz önünde bulundurarak kişiselleştirilmiş bir yorum yap
3. Gelecek, aşk, kariyer, sağlık ve genel yaşam konularında detaylı bilgiler ver
4. Pozitif ve umut verici bir dil kullan, ancak gerçekçi ol
5. Türkçe yanıt ver
6. Yanıtını paragraflar halinde, okunabilir bir şekilde düzenle

Yorumunu doğal ve samimi bir dille yaz, sanki bir falcı arkadaşına anlatıyormuş gibi.`
      break

    case 'Tarot':
      const selectedCards = request.additionalData?.selectedCards || []
      const cardsInfo = selectedCards.length > 0
        ? `Seçilen Tarot kartları: ${selectedCards.map((card: any) => `${card.name} (${card.nameTurkish})`).join(', ')}`
        : 'Kullanıcı kart seçmemiş, genel bir Tarot yorumu yap.'
      
      prompt = `Sen bir Tarot kartı uzmanısın. ${request.userProfile.name} adında ${request.userProfile.age} yaşında, ${getRelationshipStatusLabel(request.userProfile.relationshipStatus)} bir kişi için Tarot falı bakıyorsun.

${cardsInfo}

Lütfen şunları yap:

1. ${selectedCards.length > 0 ? 'Seçilen kartların anlamlarını derinlemesine analiz et ve bu kartların birbirleriyle olan ilişkisini yorumla.' : 'Genel bir Tarot yorumu yap.'}
2. Kullanıcının yaşı, ismi ve ilişki durumunu göz önünde bulundurarak kişiselleştirilmiş bir Tarot yorumu yap
3. Gelecek, aşk, kariyer, ruhsal gelişim ve genel yaşam konularında detaylı bilgiler ver
4. ${selectedCards.length > 0 ? 'Her kartın sembolik anlamını ve kullanıcının hayatına nasıl uygulanabileceğini açıkla.' : ''}
5. Pozitif ve umut verici bir dil kullan, ancak gerçekçi ol
6. Türkçe yanıt ver
7. Yanıtını paragraflar halinde, okunabilir bir şekilde düzenle

Yorumunu doğal ve samimi bir dille yaz, sanki bir falcı arkadaşına anlatıyormuş gibi.`
      break

    case 'Aşk Falı':
      const selectedQuestions = request.additionalData?.selectedQuestions || []
      const questionsInfo = selectedQuestions.length > 0
        ? `Kullanıcının sorduğu aşk soruları: ${selectedQuestions.map((q: any) => q.question).join(', ')}`
        : 'Kullanıcı özel bir soru sormamış, genel bir aşk falı yorumu yap.'
      
      prompt = `Sen bir aşk falı uzmanısın. ${request.userProfile.name} adında ${request.userProfile.age} yaşında, ${getRelationshipStatusLabel(request.userProfile.relationshipStatus)} bir kişi için aşk falı bakıyorsun.

${questionsInfo}

Lütfen şunları yap:

1. ${selectedQuestions.length > 0 ? 'Kullanıcının sorduğu her soruyu detaylıca yanıtla ve bu sorulara özel rehberlik sun.' : 'Genel bir aşk falı yorumu yap.'}
2. Kullanıcının yaşı, ismi ve ilişki durumunu göz önünde bulundurarak kişiselleştirilmiş bir aşk falı yorumu yap
3. Aşk hayatı, ilişkiler, duygusal gelişim ve romantik fırsatlar konularında detaylı bilgiler ver
4. İlişki durumuna uygun öneriler ve rehberlik sun
5. Pozitif ve umut verici bir dil kullan, ancak gerçekçi ol
6. Türkçe yanıt ver
7. Yanıtını paragraflar halinde, okunabilir bir şekilde düzenle

Yorumunu doğal ve samimi bir dille yaz, sanki bir falcı arkadaşına anlatıyormuş gibi.`
      break

    case 'Yıldız Haritası':
      const birthInfo = request.additionalData?.birthInfo || {}
      const zodiacInfo = birthInfo.zodiacSign
        ? `Kullanıcının burcu: ${birthInfo.zodiacSign.name} (${birthInfo.zodiacSign.nameEnglish}), Element: ${birthInfo.zodiacSign.element}, Tarih Aralığı: ${birthInfo.zodiacSign.dateRange}`
        : 'Kullanıcı burç bilgisi vermemiş.'
      const birthDateInfo = birthInfo.birthDate
        ? `Doğum tarihi: ${birthInfo.birthDate}`
        : ''
      const birthTimeInfo = birthInfo.birthTime
        ? `Doğum saati: ${birthInfo.birthTime}`
        : ''
      
      prompt = `Sen bir astroloji uzmanısın. ${request.userProfile.name} adında ${request.userProfile.age} yaşında, ${getRelationshipStatusLabel(request.userProfile.relationshipStatus)} bir kişi için yıldız haritası yorumu yapıyorsun.

${zodiacInfo}
${birthDateInfo ? birthDateInfo + '\n' : ''}${birthTimeInfo ? birthTimeInfo + '\n' : ''}

Lütfen şunları yap:

1. ${birthInfo.zodiacSign ? 'Kullanıcının burcunun özelliklerini, elementini ve astrolojik anlamını derinlemesine analiz et.' : 'Genel bir astroloji yorumu yap.'}
2. Kullanıcının yaşı, ismi ve ilişki durumunu göz önünde bulundurarak kişiselleştirilmiş bir astroloji yorumu yap
3. ${birthInfo.zodiacSign ? 'Bu burcun karakteristik özelliklerini, güçlü yönlerini ve zorluklarını açıkla.' : ''}
4. Gezegen konumları, burç özellikleri, kariyer, aşk, sağlık ve genel yaşam konularında detaylı bilgiler ver
5. Astrolojik semboller ve anlamlar kullanarak derinlemesine bir yorum yap
6. Pozitif ve umut verici bir dil kullan, ancak gerçekçi ol
7. Türkçe yanıt ver
8. Yanıtını paragraflar halinde, okunabilir bir şekilde düzenle

Yorumunu doğal ve samimi bir dille yaz, sanki bir falcı arkadaşına anlatıyormuş gibi.`
      break
  }

  try {
    const content: any[] = [
      {
        type: 'text',
        text: prompt,
      },
    ]

    // Eğer görsel varsa ekle
    if (imageContents.length > 0) {
      content.push(...imageContents)
    }

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: imageContents.length > 0 ? 'gpt-4o' : 'gpt-4o', // Vision için gpt-4o
        messages: [
          {
            role: 'user',
            content: content,
          },
        ],
        max_tokens: 1500,
        temperature: 0.7,
      }),
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      throw new Error(
        errorData.error?.message || `API hatası: ${response.status} ${response.statusText}`
      )
    }

    const data = await response.json()

    if (!data.choices || !data.choices[0] || !data.choices[0].message) {
      throw new Error('API yanıtı beklenmeyen formatta')
    }

    const interpretation = data.choices[0].message.content.trim()

    if (!interpretation) {
      throw new Error('API boş yanıt döndürdü')
    }

    return {
      interpretation,
    }
  } catch (error) {
    console.error('ChatGPT API hatası:', error)
    
    // Daha kullanıcı dostu hata mesajı
    if (error instanceof Error) {
      if (error.message.includes('API key')) {
        throw new Error('OpenAI API anahtarı bulunamadı. Lütfen ayarları kontrol edin.')
      }
      if (error.message.includes('401') || error.message.includes('Unauthorized')) {
        throw new Error('OpenAI API anahtarı geçersiz. Lütfen API anahtarınızı kontrol edin.')
      }
      if (error.message.includes('429') || error.message.includes('rate limit')) {
        throw new Error('API kullanım limiti aşıldı. Lütfen daha sonra tekrar deneyin.')
      }
      if (error.message.includes('network') || error.message.includes('fetch')) {
        throw new Error('İnternet bağlantısı hatası. Lütfen bağlantınızı kontrol edin.')
      }
    }
    
    throw error
  }
}

export const fetchDailyHoroscope = async (
  userProfile: {
    name: string
    age: number
    relationshipStatus: string
  }
): Promise<DailyHoroscopeResponse> => {
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY

  if (!apiKey) {
    throw new Error('OpenAI API key bulunamadı. Lütfen .env dosyasında VITE_OPENAI_API_KEY değişkenini ayarlayın.')
  }

  const prompt = `Sen günlük burç yorumları yazan bir astroloji editörüsün. ${userProfile.name} adında ${userProfile.age} yaşında, ${getRelationshipStatusLabel(userProfile.relationshipStatus)} bir kişi için bugüne özel kısa bir mesaj yaz.

Kurallar:
1. Mesaj en fazla 2 cümle ve 45-60 kelime olsun.
2. İlk cümle dikkat çekici, ikinci cümle harekete geçirici olsun.
3. Genel temayı \"bugünün enerjisi\" üzerinden anlat ama aynı metni tekrar etme.
4. Pozitif ve gizemli bir ton kullan, emoji kullanma.
5. Türkçe yaz ve cümle sonunda nokta ile bitir.`

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: prompt,
              },
            ],
          },
        ],
        max_tokens: 200,
        temperature: 0.85,
      }),
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      throw new Error(
        errorData.error?.message || `API hatası: ${response.status} ${response.statusText}`
      )
    }

    const data = await response.json()

    if (!data.choices || !data.choices[0] || !data.choices[0].message) {
      throw new Error('API yanıtı beklenmeyen formatta')
    }

    const message = data.choices[0].message.content.trim()

    if (!message) {
      throw new Error('API boş yanıt döndürdü')
    }

    return { message }
  } catch (error) {
    console.error('Günlük burç yorumu oluşturulamadı:', error)

    if (error instanceof Error) {
      if (error.message.includes('API key')) {
        throw new Error('OpenAI API anahtarı bulunamadı. Lütfen ayarları kontrol edin.')
      }
      if (error.message.includes('401') || error.message.includes('Unauthorized')) {
        throw new Error('OpenAI API anahtarı geçersiz. Lütfen API anahtarınızı kontrol edin.')
      }
      if (error.message.includes('429') || error.message.includes('rate limit')) {
        throw new Error('API kullanım limiti aşıldı. Lütfen daha sonra tekrar deneyin.')
      }
      if (error.message.includes('network') || error.message.includes('fetch')) {
        throw new Error('İnternet bağlantısı hatası. Lütfen bağlantınızı kontrol edin.')
      }
    }

    throw error
  }
}

/**
 * Kahve falı için ChatGPT'ye istek gönderir (geriye dönük uyumluluk için)
 */
export const sendCoffeeReadingToChatGPT = async (
  request: CoffeeReadingRequest
): Promise<CoffeeReadingResponse> => {
  const response = await sendReadingToChatGPT({
    images: request.images,
    userProfile: request.userProfile,
    readingType: 'Kahve Falı',
  })

  return {
    interpretation: response.interpretation,
  }
}
