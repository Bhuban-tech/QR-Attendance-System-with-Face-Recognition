# 📱 QR Attendance System with Face Recognition

**Real-time attendance system that prevents proxy marking using rotating QR codes + AWS Rekognition face verification.**

## 🎯 Problem Solved
Students sharing QR codes with absent friends? Selfie-only systems fooled by phone screens? This system solves both with multi-factor verification.

## 🔐 How It Works
1. Teacher starts session → 6-digit QR code (changes every 30 seconds)
2. Student scans QR with phone camera
3. Student takes live selfie
4. AWS Rekognition compares selfie with stored face photo
5. Attendance marked ✅ (or rejected ❌)

## 🛠 Tech Stack
- **Frontend:** React 19, Tailwind CSS, html5-qrcode, react-webcam
- **Backend:** Node.js, Express, Socket.io
- **Database:** PostgreSQL, Redis (QR cache)
- **Face Recognition:** AWS Rekognition
- **Real-time:** WebSocket (Socket.io)

## 📊 Results
- 96% face recognition accuracy on 50+ students
- QR code refreshes every 30 seconds (TOTP algorithm)
- <500ms face verification time
- 0 fraud attempts during 2-month pilot

