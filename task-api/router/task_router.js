const express = require("express");
const router = express.Router();
const mdw = require("../middleware/auth.middleware");
const jwt = require("jsonwebtoken");
const db = require("../objects/db.objects");



// ---------------- add task endpoint -----------------

router.post('/add',
  async (req, res) => {
    let t = req.body;
    if (!t.name || !t.description) {
      return res.json({ ok: false, msg: "All fields are required" });
    }
    try {
      const con = await db();
      const [result] = await con.execute("CALL sp_task_add(?, ?, ?, ?, ?, ?)", [
        t.user_id,
        t.name,
        t.description,
        t.start_date,
        t.end_date,
        t.task_catagory
      ]);

      return res.json(result[0][0]);
    } catch (error) {
      console.error("Error adding user:", error);
      return res.status(500).json({ ok: false, msg: "An error occurred while adding the user" });
    }
  });

// ------------------- task getall endpoint ------------
router.post("/getall",
  async (req, res) => {
    let con = await db();
    let data = await con.execute("CALL sp_task_getall()", []);
    res.json(data[0][0])
  }
)
// ------------------- task update endpoint ------------
router.post("/update", async (req, res) => {
  let t = req.body;
  if (!t.id || !t.name || !t.description) {
    return res.json({
      ok: false,
      msg: "All data is mandatory",
    });
  }
  try {
    let con = await db();
    let data = await con.execute("CALL sp_task_update(?,?,?,?,?)", [
      t.id,
      t.name,
      t.description,
      t.start_date,
      t.end_date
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
// -------------------count all  task endpoint ------------
router.post("/count",
  async (req, res) => {
    try {
      const con = await db();
      const [rows] = await con.execute("CALL sp_task_count()");
      const total = rows[0]?.[0]?.total_task ?? 0;
      res.json({
        ok: true,
        total_task: total
      });
    } catch (error) {
      console.error("Error fetching student count:", error);
      res.status(500).json({
        ok: false,
        msg: "Database error: " + error.message
      });
    }
  });
// ------------------- removetask endpoint ------------
router.post("/remove/:id",
  [mdw.is_logged_in], async (req, res) => {
    try {
      let tid = req.params.id;
      let con = await db();
      await con.execute("CALL sp_task_remove(?)", [tid]);
      res.json({
        ok: true,
        msg: "Task has been deleted",
      });
    } catch (err) {
      console.error("Error in /remove_user:", err);
      res.status(500).json({
        ok: false,
        msg: "Internal server error",
      });
    }
  });

module.exports = router;