const express = require("express");
const router = express.Router();
const mdw = require("../middleware/auth.middleware");
const jwt = require("jsonwebtoken");
const db = require("../objects/db.objects");

const path = require("path");
const multer = require("multer");
const upload_profile = multer({
  dest: path.join(__dirname, "../../uploads/profile")
})
// const path = require("path");
// const multer = require("multer");
// const upload = multer({
//   des:path.join(__dirname,"../../uploads")
// });
// const uploadDir = path.join(__dirname, "../../uploads/profiles");
// if (!fs.existsSync(uploadDir)) {
//   fs.mkdirSync(uploadDir, { recursive: true });
// }

// const storage = multer.diskStorage({
//   destination: uploadDir,
//   filename: (req, file, cb) => {
//     cb(null, `profile_${req.user.id}_${Date.now()}${path.extname(file.originalname)}`);
//   }
// });
// const upload = multer({
//   storage, limits: {
//     fileSize: 20971520
//   }
// });
// ---------------- add user endpoint -----------------

router.post('/add',
  async (req, res) => {
    let u = req.body;
    if (!u.name || !u.email || !u.password) {
      return res.json({ ok: false, msg: "All fields are required" });
    }
    try {
      const con = await db();
      const [result] = await con.execute("CALL sp_user_add(?, ?, ?)", [
        u.name,
        u.email,
        u.password
      ]);

      return res.json(result[0][0]);
    } catch (error) {
      console.error("Error adding user:", error);
      return res.status(500).json({ ok: false, msg: "An error occurred while adding the user" });
    }
  });

// ----------------- user authenticate endpoint -------------

router.post(
  '/authenticate',
  async (req, res) => {
    let u = req.body;
    if (!u.email || !u.password) {
      res.send("Email and Password are mandatory")
    } else {
      let con = await db();
      let data = await con.execute("CALL sp_user_authenticate(?,?)",
        [u.email, u.password]);
      data = data[0][0][0];
      if (data.ok) {
        let token = jwt.sign(data.data, process.env.TOKEN_SECRET, { expiresIn: '24h' })
        data.token = token
      }
      res.json(data);
    }
  }
);
// --------------------- user update endpoint ---------------

router.post("/update", async (req, res) => {
  let u = req.body;
  if (!u.id || !u.name || !u.email) {
    return res.json({
      ok: false,
      msg: "All data is mandatory",
    });
  }
  try {
    let con = await db();
    let data = await con.execute("CALL sp_user_update(?,?,?)", [
      u.id,
      u.name,
      u.email
    ]);
    res.json(data[0]);
  } catch (error) {
    console.error("Database Error:", error);
    res.status(500).json({
      ok: false,
      msg: "Internal server error. Check server logs.",
    });
  }
});


// ------------------- user getall endpoint ------------

router.post("/getall",
  async (req, res) => {
    let con = await db();
    let data = await con.execute("CALL sp_user_getall()", []);
    res.json(data[0][0])
  }
)

// ------------------- user search endpoint --------------
router.post("/search",
  async (req, res) => {
    let u = req.body;
    let con = await db();
    let data = await con.execute(" CALL sp_user_search(? ,?, ?, ?, ?)", [
      u.id || 0,
      u.name || "",
      u.email || "",
      u.rc || 10,
      u.page || 1,
    ]);
    res.json(data[0][0]);
  });
// ------------------- user remove endpoint --------------
router.post("/remove_user/:id", [mdw.is_logged_in], async (req, res) => {
  try {
    let uid = req.params.id;
    let con = await db();
    await con.execute("CALL sp_user_remove(?)", [uid]);
    res.json({
      ok: true,
      msg: "User has been deleted",
    });
  } catch (err) {
    console.error("Error in /remove_user:", err);
    res.status(500).json({
      ok: false,
      msg: "Internal server error",
    });
  }
});
// ----------------task user get by id endpoint -----------------
router.post('/tasks-by-id', async (req, res) => {
  const { id } = req.body;
  if (!id) return res.json({ ok: false, msg: "User ID is required" });

  try {
    const con = await db();
    const [result] = await con.execute("CALL sp_get_tasks_by_user_id(?)", [id]);
    return res.json({ ok: true, data: result[0] });
  } catch (error) {
    console.error("Error:", error);
    return res.status(500).json({ ok: false, msg: "Error fetching user tasks" });
  }
});
// ----------------user get_self endpoint -----------------
router.post("/get_self", [mdw.is_logged_in],
  async (req, res) => {
    let uid = req.user.id;
    let con = await db();
    let data = await con.execute(" CALL sp_user_get_self(?)", [
      uid
    ]);
    res.json(data[0][0]);
  });
// ---------------- upadte name self endpoint -----------------
router.post("/update_name_self", [mdw.is_logged_in],
  async (req, res) => {
    let uid = req.user.id;
    let u = req.body;
    if (!u.name) {
      res, json({ ok: false, msg: "Name id is Mandatory" })
    } else {
      let con = await db();
      let data = await con.execute(" CALL sp_user_update_name_self(?, ?)", [
        uid, u.name
      ]);
      res.json(data[0][0]);
    }
  });
// ----------------update email self endpoint -----------------
router.post("/update_email_self", [mdw.is_logged_in],
  async (req, res) => {
    let uid = req.user.id;
    let u = req.body;
    if (!u.email) {
      res, json({ ok: false, msg: "Email id is Mandatory" })
    } else {
      let con = await db();
      let data = await con.execute(" CALL sp_user_update_email_self(?, ?)", [
        uid, u.email
      ]);
      res.json(data[0][0]);
    }
  });
// ----------------update user password self endpoint -----------------
router.post("/update_password_self", [mdw.is_logged_in],
  async (req, res) => {
    let uid = req.user.id;
    let u = req.body;
    if (!u.password) {
      res, json({ ok: false, msg: "password id is Mandatory" })
    } else {
      let con = await db();
      let data = await con.execute(" CALL sp_user_update_password_self(?, ?)", [
        uid, u.password
      ]);
      res.json(data[0][0]);
    }
  });

router.post("/update_profile_self",
  [mdw.is_logged_in, upload_profile.single("profile")],
  async (req, res) => {
    if (!req.file) {
      res.json({
        ok: false,
        msg: "No profile"
      })
    } else {
      let uid = req.user.id;
      let profile = req.file;
      let con = await db();
      let data = await con.execute("CALL sp_user_update_profile_self(?, ?)",
        [
          uid,
          profile
        ]);
      res.json(data[0]);
    }
  }
)

router.post('/get_profile_self',
  [mdw.is_logged_in],
  async (req, res) => {
    let uid = req.user.id;
    const con = await db();

    const data = await con.execute("CALL sp_user_get_profile_self(?)", [uid]);
    const profile = data[0][0][0].profile;

    if (!profile || !profile.minetype || !profile.path) {
      res.type('png');
      res.sendFile(path.join(__dirname, "../../uploads/profile/default_profile.png"));
    } else {
      res.set('content-type',profile.minetype);
      res.sendFile(profile.path);
    }
  });


router.post("/count",
  async (req, res) => {
    try {
      const con = await db();
      const [rows] = await con.execute("CALL sp_user_count()");
      const total = rows[0]?.[0]?.total_user ?? 0;
      res.json({
        ok: true,
        total_user: total
      });
    } catch (error) {
      console.error("Error fetching student count:", error);
      res.status(500).json({
        ok: false,
        msg: "Database error: " + error.message
      });
    }
  });


module.exports = router;