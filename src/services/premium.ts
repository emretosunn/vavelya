import { Capacitor } from '@capacitor/core'
import { InAppPurchase2, IAPProduct } from '@awesome-cordova-plugins/in-app-purchase-2'
import { setPremiumStatus } from '../utils/localStorage'

const PRODUCT_ID = import.meta.env.VITE_PREMIUM_PRODUCT_ID || 'vavelya_premium'
const ALIAS = 'vavelyaPremium'

let storeInitialized = false
let cachedProduct: IAPProduct | null = null
let initializingPromise: Promise<{ isAvailable: boolean; price?: string }> | null = null

const isNative = () => Capacitor.isNativePlatform()

export const initializePremiumStore = async (): Promise<{ isAvailable: boolean; price?: string }> => {
  if (!isNative()) {
    return { isAvailable: false }
  }

  if (storeInitialized && cachedProduct) {
    return { isAvailable: true, price: cachedProduct.price }
  }

  if (initializingPromise) {
    return initializingPromise
  }

  initializingPromise = new Promise((resolve, reject) => {
    try {
      const store = InAppPurchase2
      store.verbosity = store.DEBUG

      store.register({
        id: PRODUCT_ID,
        alias: ALIAS,
        type: store.NON_CONSUMABLE,
      })

      store.when(PRODUCT_ID).approved((product: IAPProduct) => {
        setPremiumStatus({
          isActive: true,
          purchasedAt: new Date().toISOString(),
          platform: Capacitor.getPlatform(),
          orderId: product.transaction?.id,
        })
        product.finish()
      })

      store.when(PRODUCT_ID).updated((product: IAPProduct) => {
        cachedProduct = product
      })

      store.error((err: any) => {
        console.error('IAP hata:', err)
        reject(new Error(err.message || 'Ödeme sistemi hata verdi.'))
      })

      store.ready(() => {
        storeInitialized = true
        resolve({
          isAvailable: true,
          price: cachedProduct?.price,
        })
      })

      store.refresh()
    } catch (error) {
      console.error('IAP başlatma hatası:', error)
      reject(error instanceof Error ? error : new Error('Ödeme sistemi başlatılamadı.'))
    }
  })

  return initializingPromise
}

export const purchasePremium = async (): Promise<void> => {
  if (!isNative()) {
    throw new Error('Satın alma yalnızca Google Play üzerinden yapılabilir.')
  }

  const store = InAppPurchase2
  if (!storeInitialized) {
    await initializePremiumStore()
  }

  await store.order(PRODUCT_ID)
}

export const restorePremiumPurchases = async (): Promise<void> => {
  if (!isNative()) {
    throw new Error('Yalnızca Google Play üzerinden alınan satın almalar geri yüklenebilir.')
  }

  await InAppPurchase2.refresh()
}

export const getProductPrice = () => cachedProduct?.price

