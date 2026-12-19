

const firebaseConfig = {
    apiKey: "YOUR_EXISTING_API_KEY",
    authDomain: "boke-gudo-student-manage-496e8.firebaseapp.com",
    projectId: "boke-gudo-student-manage-496e8",
    storageBucket: "boke-gudo-student-manage-496e8.firebasestorage.app",
    messagingSenderId: "1005537236383",
    appId: "1:1005537236383:web:af55a5746ca0bea381d9aa",
    measurementId: "G-0KQ99VQCJM"
};

firebase.initializeApp(firebaseConfig);

window.db = firebase.firestore();

