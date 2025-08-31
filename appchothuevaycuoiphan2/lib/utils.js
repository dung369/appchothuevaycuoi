"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.firebaseAnalytics = exports.firebaseApp = exports.db = void 0;
exports.cn = cn;
var clsx_1 = require("clsx");
var tailwind_merge_1 = require("tailwind-merge");
// Firebase SDK imports
var app_1 = require("firebase/app");
var analytics_1 = require("firebase/analytics");
var firestore_1 = require("firebase/firestore");
// Your web app's Firebase configuration
var firebaseConfig = {
    apiKey: "AIzaSyCwBJ_gJu2V7K7w3F2ka2divFBvi76Raho",
    authDomain: "appchothuevaycuoiphan2.firebaseapp.com",
    projectId: "appchothuevaycuoiphan2",
    storageBucket: "appchothuevaycuoiphan2.firebasestorage.app",
    messagingSenderId: "478886766416",
    appId: "1:478886766416:web:ed8e149ce09721b62cae55",
    measurementId: "G-SGRSDWSEZP",
};
// Initialize Firebase
var app = (0, app_1.initializeApp)(firebaseConfig);
exports.firebaseApp = app;
var analytics = typeof window !== "undefined" ? (0, analytics_1.getAnalytics)(app) : undefined;
exports.firebaseAnalytics = analytics;
exports.db = (0, firestore_1.getFirestore)(app);
function cn() {
    var inputs = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        inputs[_i] = arguments[_i];
    }
    return (0, tailwind_merge_1.twMerge)((0, clsx_1.clsx)(inputs));
}
