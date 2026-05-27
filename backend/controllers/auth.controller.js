const userModel = require("../model/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const sendEmail = require("../utils/sendEmail");

//create account
exports.createAccount = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please enter all information",
      });
    }
    //check if exist
    const isExist = await userModel.findOne({ email });
    if (isExist) {
      return res.status(400).json({
        success: false,
        message: "This Mail Already Used. Please enter another mail.",
      });
    }
    const salt = bcrypt.genSaltSync(10);
    const hashPassword = bcrypt.hashSync(password, salt);
    //generate OTP
    const Generatedotp = Math.floor(100000 + Math.random() * 900000);

    const saveUser = new userModel({
      name,
      email,
      password: hashPassword,
      isVerified: false,
      otp: Generatedotp,
    });
    await saveUser.save();
    await sendEmail(
      email,
      "Verify Your OTP",
      `<h1>Your OTP is ${Generatedotp}</h1>`,
    );
    return res.status(201).json({
      success: true,
      message: "Account Created Successfully. Now Please Verify OTP",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};

//verify account
exports.verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;
    const user = await userModel.findOne({ email: email });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User Not Found",
      });
    }
    if (otp != user.otp) {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP , Please enter a valid OTP",
      });
    }
    const updateUser = await userModel.findByIdAndUpdate(user._id, {
      isVerified: true,
      otp: null,
    });
    res.status(200).json({
      success: true,
      message: "OTP Verified.",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};

//login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please Enter Both Mail and Password",
      });
    }
    const user = await userModel.findOne({ email }).select("+password");
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User Not Found.",
      });
    }
    const checkPassword = await bcrypt.compare(password, user.password);
    if (!checkPassword) {
      return res.status(400).json({
        success: false,
        message: "Please Enter the Correct Password.",
      });
    }
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "15m",
    });
    res.cookie("token", token, { httpOnly: true, secure: false });
    const sendUser = await userModel.findOne({ email });
    return res.status(200).json({
      success: true,
      message: "Logged In",
      data: sendUser,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};

//logout
exports.logout = async (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: false,
    });

    return res.status(200).json({ message: "Logged out successfully" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};

exports.getMe = async (req, res) => {
  try {
    const user = await userModel.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
    return res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};