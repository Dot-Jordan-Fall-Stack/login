const jwt = require("jsonwebtoken"); // [cite: 1512]

const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization; // جلب التوكن من الهيدر [cite: 1514]
  if (!authHeader) return res.status(401).json({ message: "غير مصرح لك، يرجى تسجيل الدخول" }); // [cite: 1515, 1516]

  const token = authHeader.split(" ")[1]; // فصل كلمة Bearer عن التوكن [cite: 1517]

  try {
    const decoded = jwt.verify(token, process.env.SECRET); // التحقق من صحة التوكن [cite: 1519]
    req.user = decoded; // تخزين بيانات المستخدم بالطلب عشان نستفيد منها بعدين [cite: 1520]
    next(); // السماح بالمرور للـ Controller [cite: 1521]
  } catch (err) {
    return res.status(403).json({ message: "التوكن غير صالح أو منتهي الصلاحية" }); // [cite: 1524]
  }
};

module.exports = authenticate; // [cite: 1527]