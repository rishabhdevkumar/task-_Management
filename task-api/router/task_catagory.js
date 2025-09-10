const express = require("express");
const router = express.Router();
// const mdw = require("../middleware/auth.middleware");
const db = require("../objects/db.objects");



// ---------------- add catagory endpoint -----------------

router.post('/add',
    async (req, res) => {
        let cat = req.body;
    if (!cat.name || !cat.short_name ) {
        return res.json({ ok: false, msg: "All fields are required" });
    }
    try {
        const con = await db();
        const [result] = await con.execute("CALL sp_task_catagory_add(?, ?)", [
            cat.name,
            cat.short_name
        ]);

        return res.json(result[0][0]);
    } catch (error) {
        console.error("Error adding user:", error);
        return res.status(500).json({ ok: false, msg: "An error occurred while adding the user" });
    }
});

 // ------------------- catagory getall endpoint ------------

 router.post("/getall",
    async(req,res)=>{
        let con = await db();
        let data = await con.execute("CALL sp_task_catagory_getall()",[]);
        res.json(data[0][0])
    }
  )
//   ----------------- catagory update endpoint ---------------
router.post("/update", async (req, res) => {
    let cat = req.body;
    if (!cat.id || !cat.name || !cat.short_name) {
      res.json({
        ok: false,
        msg: "All data is mandatory",
      });
    } else {
      let con = await db();
      let data = await con.execute("CALL sp_task_catagory_update(?,?,?)", [
        c.id,
        c.code,
        c.name,
        c.short_name,
      ]);
      res.json(data[0]);
    }
  });

  
module.exports = router;