const User = require('../models/User');
const bcrypt = require('bcrypt');

exports.register = async (req, res) => {
  try {
    const { username, password, email, phone } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ username, password: hashedPassword, email, phone });
    await user.save();
    res.redirect('/login');
  } catch (err) {
    res.render('register', { error: 'Đăng ký thất bại!' });
  }
};

exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.render('login', { error: 'Sai thông tin đăng nhập!' });
    }
    req.session.userId = user._id;
    res.redirect('/');
  } catch (err) {
    res.render('login', { error: 'Đăng nhập thất bại!' });
  }
};

exports.logout = (req, res) => {
  req.session.destroy();
  res.redirect('/login');
};

exports.forgot = (req, res) => {
  res.render('forgot'); // Chỉ render giao diện, chưa xử lý gửi mail
};