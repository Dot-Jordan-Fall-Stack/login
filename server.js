const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();
const PORT = 5000;

app.use(express.json()); // [cite: 1053]
const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes); // تشغيل مسارات التسجيل والدخول

// وهيك بنقدر نستخدم الـ Middleware لحماية مسار التبرعات (Items)
// const authenticate = require("./middlewares/authMiddleware");
// app.use("/api/items", authenticate, itemRoutes);

// استدعاء ملف المسارات (Routes) [cite: 1054]
const itemRoutes = require("./routes/itemRoutes");

// أي طلب بيبدأ بـ /api/items رح يروح لملف itemRoutes [cite: 1055]
app.use("/api/items", itemRoutes);

// الاتصال بالداتابيز
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("تم الاتصال بقاعدة بيانات AounDB بنجاح ✅");
  })
  .catch((err) => {
    console.log("خطأ في الاتصال: ", err);
  });

app.listen(PORT, () => {
  console.log(`السيرفر شغال على الرابط http://localhost:${PORT}`);
}); // [cite: 1056]