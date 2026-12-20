

const firebaseConfig = {
    apiKey: "AIzaSyAf22at-SYqhO7xaETwMo5mVeIzV8xlMQ8",
    authDomain: "boke-gudo-student-management.firebaseapp.com",
    projectId: "boke-gudo-student-management",
    storageBucket: "boke-gudo-student-management.firebasestorage.app",
    messagingSenderId: "1061655408984",
    appId: "1:1061655408984:web:23122aa891d959363a352d",
    measurementId: "G-3S3V4H8HMS"
};


if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}

window.auth = firebase.auth();
window.db = firebase.firestore();



