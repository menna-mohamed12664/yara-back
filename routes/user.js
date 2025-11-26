const express = require("express");
const Users = require("../models/users");
const router = express.Router();

const multer = require("multer");
const auth = require("../middleware/auth");
const admin = require("../middleware/admin");

//post
router.post("/users", (req, res) => {
  console.log(req.body);

  const user = new Users(req.body);
  user
    .save()
    .then((user) => res.status(200).send(user))
    .catch((err) => res.status(400).send(err));
});

//get
router.get("/users", admin, (req, res) => {
  Users.find({})
    .then((user) => {
      if (user.length === 0) {
        return res.status(404).send("not found users!");
      }
      res.status(200).send(user);
    })
    .catch((e) => res.status(400).send(e));
});

//get by id
router.get("/users/:id", auth, (req, res) => {
  const _id = req.params.id;
  Users.findById(_id)
    .then((user) => {
      if (!user) {
        res.status(404).send("user is not found");
      }
      res.status(200).send(user);
    })
    .catch((e) => res.status(400).send(e));
});

//patch
router.patch("/users/:id", auth, async (req, res) => {
  try {
    const updates = Object.keys(req.body);
    const _id = req.params.id;
    const user = await Users.findById(_id);
    
    if (!user) {
      return res.status(404).send("not found user!");
    }
    updates.forEach((ele) => (user[ele] = req.body[ele]));
    await user.save();
    res.status(200).send(user);
  } catch (e) {
    res.status(400).send(e);
  }
});
//delete
router.delete("/users/:id", auth, async (req, res) => {
  try {
    const _id = req.params.id;
    const user = await Users.findByIdAndDelete(_id);
    if (!user) {
      return res.status(404).send("user not found!");
    }
    res.status(200).send(user);
  } catch (e) {
    res.status(400).send(e);
  }
});

const upload = multer({
  limits: { fileSize: 1000000 },
});

router.post(
  "/users/:id/avatar",auth,upload.single("avatar"),
  async (req, res) => {
    try {
      const user = await Users.findById(req.params.id);
      if (!user) return res.status(404).send("user not found ");
      user.avatar = req.file.buffer;
      await user.save();
      res.status(200).send("تم رفع الصورة بنجاااااح");
    } catch (e) {
      res.status(400).send(e.message);
    }
  }
);

router.get("/users/:id/avatar", auth, async (req, res) => {
  try {
    const user = await Users.findById(req.params.id);
    if (!user || !user.avatar) {
      return res.status(404).send("user not found");
    }
    res.set("content-type", "image/png");
    res.status(200).send(user.avatar);
  } catch (e) {
    res.status(400).send(e.message);
  }
});

router.post("/login", async (req, res) => {
  try {
    const user = await Users.findByCredentials(
      req.body.email,
      req.body.password
    );
    if (!user) return res.status(404).send("user not found");

    const token = await user.generateToken();
    res.status(200).send({ user ,token });
  } catch (e) {
    res.status(400).send({ error: e.message });
  }
});

router.post("/users", async (req, res) => {
  try {
    const user = new Users({ ...req.body, rol: "student" });
    const token=await user.generateToken()
    await user.save();
    res.status(200).send({ user , token});
  } catch (e) {
    res.status(400).send({ error: e.message });
  }
});

router.get("/profile"  ,auth, async (req, res) => {
  res.status(200).send(req.user);
});

router.delete("/logout", auth, async (req, res) => {
  try {
    req.user.tokens = req.user.tokens.filter((f) => f.token !== req.token);
    await req.user.save();
    res.send(" تم تسجيل خروجك");
  } catch (e) {
    res.status(500).send({ error: e.message });
  }
});

router.delete("/logoutAll", auth, async (req, res) => {
  try {
    req.user.tokens = [];
    await req.user.save();
    res.send("   تم تسجيل خروجك من جميع الاجهزة");
  } catch (e) {
    res.status(500).send({ error: e.message });
  }
});

module.exports = router;
