const mongoose = require("mongoose");
const bcrypt = require("bcrypt"); // استدعاء مكتبة التشفير

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
});

// تشفير كلمة المرور قبل الحفظ
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const saltRounds = 10;
  this.password = await bcrypt.hash(this.password, saltRounds); // التشفير هنا [cite: 1464]
  next();
});

// دالة لمقارنة الباسورد وقت تسجيل الدخول
userSchema.methods.comparePassword = async function (password) {
  return await bcrypt.compare(password, this.password); // المقارنة [cite: 1467, 1469]
};

module.exports = mongoose.model("User", userSchema);