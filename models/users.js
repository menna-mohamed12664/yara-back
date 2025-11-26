const mongoose = require("mongoose");
const validator = require("validator");
const bcryptjs = require("bcryptjs");
const jwt = require("jsonwebtoken");

const userSchema = new mongoose.Schema({
  userName: {
    type: String,
    required: true,
    trim: true,
  },
  password: {
    type: String,
    required: true,
    trim: true,
    minlength: 7,
    validate(value) {
      var strongRegex = new RegExp(
        "^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])"
      );
      if (!strongRegex.test(value)) {
        throw new Error(
          "password must include lowercase, uppercase, number and special character"
        );
      }
    },
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    validate(value) {
      if (!validator.isEmail(value)) {
        throw new Error("INVALID EMAIL");
      }
    },
  },
  age: {
    type: Number,
    default: 18,
    validate(value) {
      if (value <= 0) {
        throw new Error("age must be positive!");
      }
    },
  },
  avatar: Buffer,

  city: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },

  tokens: [
    {
      token: { type: String, required: true },

      createdAt: {
        type: Date,
        default: Date.now,
      },
    },
  ],

  role: {
    type: String,
    enum: ["student", "admin"],
    default: "student",
  },
});

userSchema.pre("save", async function () {
  const user = this;

  if (user.isModified("password"))
    user.password = await bcryptjs.hash(user.password, 8);
});

userSchema.statics.findByCredentials = async function (em, pass) {
  const user = await Users.findOne({ email: em });
  if (!user) {
    throw new Error("Login failed");
  }
  const isMatch = await bcryptjs.compare(pass, user.password);

  if (!isMatch) {
    throw new Error("Login failed");
  }
  return user;
};

userSchema.methods.generateToken = async function () {
  const user = this;
  const token = await jwt.sign(
    { _id: user._id.toString() },
    process.env.SECRET_KEY,
    {
      expiresIn: "1h",
    }
  );
  user.tokens = user.tokens.concat({ token });

  await user.save();
  return token;
};

userSchema.methods.toJSON = function () {
  const user = this;
  const userObj = user.toObject();

  delete userObj.password;
  delete userObj.tokens;
  return userObj;
};

const Users = mongoose.model("Users", userSchema);

module.exports = Users;
