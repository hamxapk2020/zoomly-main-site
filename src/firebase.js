import { initializeApp, getApps, getApp } from 'firebase/app'
import {
  getMessaging,
  getToken,
  onMessage,
  isSupported,
} from 'firebase/messaging'
import { getAuth } from 'firebase/auth'

const useFirebase = process.env.NEXT_PUBLIC_USE_FIREBASE === 'true'

// Dummy mocks for local / no firebase mode
const dummyFetchToken = async (setFcmToken) => {
  setFcmToken(null)
  return null
}
const dummyOnMessageListener = async () => new Promise(() => {})
const dummyAuth = {
  currentUser: null,
  signInWithEmailAndPassword: async () => {},
  signOut: async () => {},
}

let fetchToken
let onMessageListener
let auth

if (!useFirebase) {
  fetchToken = dummyFetchToken
  onMessageListener = dummyOnMessageListener
  auth = dummyAuth
} else {
  const firebaseConfig = {
    apiKey: '', // fill your config here or via env vars
    authDomain: '',
    projectId: '',
    storageBucket: '',
    messagingSenderId: '',
    appId: '',
    measurementId: '',
  }

  const firebaseApp = !getApps().length ? initializeApp(firebaseConfig) : getApp()

  const messaging = (async () => {
    try {
      const supported = await isSupported()
      if (supported) return getMessaging(firebaseApp)
      return null
    } catch {
      return null
    }
  })()

  fetchToken = async (setFcmToken) => {
    return getToken(await messaging, { vapidKey: '' })
      .then((currentToken) => {
        if (currentToken) {
          setFcmToken(currentToken)
        } else {
          setFcmToken(null)
        }
      })
      .catch((err) => {
        console.error(err)
      })
  }

  onMessageListener = async () =>
    new Promise(async (resolve) => {
      const messagingResolve = await messaging
      onMessage(messagingResolve, (payload) => {
        resolve(payload)
      })
    })

  auth = getAuth(firebaseApp)
}

export { fetchToken, onMessageListener, auth }
