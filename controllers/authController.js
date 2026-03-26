const User = require("../models/User");
const jwt = require("jsonwebtoken"); // مكتبة التوكن [cite: 1374]

// إنشاء توكن
const generateToken = (user) => {
  return jwt.sign({ id: user._id }, process.env.SECRET, { expiresIn: "1h" }); // [cite: 1381, 1382]
};

// ==========================================
// API 1: Register (إنشاء حساب)
// ==========================================
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    
    // التأكد إن الإيميل مش مسجل قبل هيك
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "الإيميل مسجل مسبقاً" });

    // إنشاء المستخدم (التشفير بصير تلقائياً بسبب الـ Model)
    const newUser = new User({ name, email, password });
    await newUser.save();

    res.status(201).json({ message: "تم إنشاء الحساب بنجاح 🎉" });
  } catch (error) {
    res.status(500).json({ message: "خطأ في السيرفر", error });
  }
};

// ==========================================
// API 2: Login (تسجيل الدخول)
// ==========================================
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // البحث عن المستخدم
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "المستخدم غير موجود" }); // [cite: 1498, 1499]

    // التحقق من الباسورد
    const isMatch = await user.comparePassword(password);
    if (!isMatch) return res.status(400).json({ message: "كلمة المرور خاطئة" }); // [cite: 1500, 1501]

    // إصدار التوكن
    const token = generateToken(user);
    res.status(200).json({ message: "تم تسجيل الدخول", token }); // [cite: 1503, 1505]
  } catch (error) {
    res.status(500).json({ message: "خطأ في السيرفر", error });
  }
};