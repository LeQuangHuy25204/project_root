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
  if (req.method === 'GET') return res.render('forgot', { message: null });
  const { email } = req.body;
  User.findOne({ email }).then(user => {
    if (!user) {
      return res.render('forgot', { message: 'Email không tồn tại trong hệ thống.' });
    }
    // Giả lập gửi mail (thực tế cần tích hợp nodemailer)
    res.render('forgot', { message: 'Yêu cầu đặt lại mật khẩu đã được gửi tới email của bạn (giả lập).' });
  }).catch(err => {
    res.render('forgot', { message: 'Có lỗi xảy ra, vui lòng thử lại.' });
  });
};