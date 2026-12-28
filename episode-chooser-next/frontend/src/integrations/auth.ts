import { initializeApp } from 'firebase/app'
import {
  GoogleAuthProvider,
  getAuth,
  onAuthStateChanged,
  signInWithPopup,
  signInWithCredential,
  signOut,
} from 'firebase/auth'
export type Profile = { uid: string; email: string; local: boolean }
declare global {
  interface Window {
    desktopAuth?: { google: () => Promise<string> }
  }
}
const options = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
}
export const configured = Object.values(options).every(Boolean)
function auth() {
  return getAuth(initializeApp(options))
}
const local = { uid: 'local', email: 'На этом устройстве', local: true }
export function observe(callback: (user: Profile | null) => void) {
  if (localStorage.getItem('localMode')) {
    callback(local)
    return
  }
  if (!configured) {
    callback(null)
    return
  }
  return onAuthStateChanged(auth(), (user) =>
    callback(user ? { uid: user.uid, email: user.email ?? '', local: false } : null),
  )
}
export async function login() {
  if (window.desktopAuth) {
    const idToken = await window.desktopAuth.google()
    await signInWithCredential(auth(), GoogleAuthProvider.credential(idToken))
  } else await signInWithPopup(auth(), new GoogleAuthProvider())
}
export function goLocal() {
  localStorage.setItem('localMode', '1')
  location.reload()
}
export async function logout() {
  if (localStorage.getItem('localMode')) localStorage.removeItem('localMode')
  else await signOut(auth())
  location.reload()
}
export async function token(uid: string) {
  const user = auth().currentUser
  if (!user || user.uid !== uid) throw new Error('Войдите повторно')
  return user.getIdToken()
}
