

const firebaseConfig = {
    apiKey: "AIzaSyA3I2v4Nf-biEnuJx7i3cHlnR4-27xG0Lk",
    authDomain: "boke-gudo-student-manage-496e8.firebaseapp.com",
    projectId: "boke-gudo-student-manage-496e8",
    storageBucket: "boke-gudo-student-manage-496e8.firebasestorage.app",
    messagingSenderId: "1005537236383",
    appId: "1:1005537236383:web:af55a5746ca0bea381d9aa",
    measurementId: "G-0KQ99VQCJM"
};

if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}

window.db = firebase.firestore();


