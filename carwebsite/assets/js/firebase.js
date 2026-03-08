import { initializeApp } from "https://gstatic.com/firebasejs/9.8.3/firebase-app.js";
import { getAnalystics } from "https://www.gstatic.com/firebasejs/9.8.3/firebase-analytics.js";

const firebaseConfig = {
    apiKey:"AIzzSyCRX1Tr27I-Uy2E7XGj1RAfEjo8EUD96Ng",
    autoDomain:"supcar-99clf.firebaseapp.com",
    projectId:"supcar-99clf",
    storageBucket:"supcar-99clf.appspot.com",
    messagingSenderId:"51634867368",
    appId:"1:51634867368:web:f65e568ab413daca8859e9",
    measyrementId:"G-L5K1R81VMH"
};

const app =initializeApp(firebaseConfig);
const analytics = getAnalystics(app);
