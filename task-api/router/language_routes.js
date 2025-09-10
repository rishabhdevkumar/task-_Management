const express = require("express");
const router = express.Router();
const db = require("../objects/db.objects"); 

router.post('/add',
    async (req, res) => {
        let lang = req.body;
    if (!lang.code || !lang.name || !lang.native ) {
        return res.json({ ok: false, msg: "All fields are required" });
    }
    try {
        const con = await db();
        const [result] = await con.execute("CALL sp_language_add(?, ?, ?)", [
            lang.code,
            lang.name,
            lang.native
        ]);
        return res.json(result[0][0]);
    } catch (error) {
        console.error("Error adding user:", error);
        return res.status(500).json({ ok: false, msg: "An error occurred while adding the user" });
    }
});

 router.post("/getall",
    async(req,res)=>{
        let con = await db();
        let data = await con.execute("CALL sp_language_getall()",[]);
        res.json(data[0][0])
    }
  )

router.post("/get_active", async (req, res) => {
  try {
    const con = await db(); 
    const [data] = await con.execute("CALL sp_language_get_active()");
    res.json({
      ok: true,
      languages: data[0]
    });
  } catch (error) {
    console.error("DB Error:", error.message);
    res.status(500).json({
      ok: false,
      msg: "Database error: " + error.message
    });
  }
});

module.exports = router;
