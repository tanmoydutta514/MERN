
const validateUser = (req, res, next) => {
  const { name, email, age } = req.body;

  if (!name || !email || age === undefined) {
    return res.status(400).json({
      success: false,
      message: "Name, email and age are required"
    });
  }

  if (typeof name !== "string" || !name.trim()) {
    return res.status(400).json({
      success: false,
      message: "Name must be a valid string"
    });
  }

  if (typeof email !== "string" ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({
      success: false,
      message: "Please provide a valid email"
    });
  }

  if (!Number.isInteger(age) || age < 1) {
    return res.status(400).json({
      success: false,
      message: "Age must be a positive integer"
    });
  }

  next();
};

export default validateUser;
