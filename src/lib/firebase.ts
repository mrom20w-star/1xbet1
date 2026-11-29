import { initializeApp } from 'firebase/app';
import { getAnalytics, isSupported } from 'firebase/analytics';
import { getDatabase } from 'firebase/database';

export const firebaseConfig = {
  apiKey: 'AIzaSyBYw7X0oQzIfzW3NeFjRX_kA1yjM1-ySF8',
  authDomain: 'ssss-de880.firebaseapp.com',
  databaseURL: 'https://ssss-de880-default-rtdb.firebaseio.com',
  projectId: 'ssss-de880',
  storageBucket: 'ssss-de880.firebasestorage.app',
  messagingSenderId: '435440127705',
  appId: '1:435440127705:web:0de52fbaf5a83cb62b78c8',
  measurementId: 'G-43959VXYMB',
};

export const firebaseApp = initializeApp(firebaseConfig);
export const rtdb = getDatabase(firebaseApp);

if (typeof window !== 'undefined') {
  isSupported()
    .then((ok) => {
      if (ok) getAnalytics(firebaseApp);
    })
    .catch(() => {});
}
