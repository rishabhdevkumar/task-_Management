const express = require("express");
const router = express.Router();
const mdw = require("../middleware/auth.middleware");
const db = require("../objects/db.objects");


 router.post("/getall",
    async(req,res)=>{
        let con = await db();
        let data = await con.execute("CALL sp_message_getall()",[]);
        res.json(data[0][0])
    }
  )


router.post('/send', async (req, res) => {
    const msg = req.body;
    if (!msg.name || !msg.email || !msg.description) {
        return res.json({ ok: false, msg: "All fields are required" });
    }
    try {
        const con = await db();
        const [result] = await con.execute("CALL sp_message_add(?, ?, ?)", [
            msg.name,
            msg.email,
            msg.description
        ]);

        return res.json(result[0][0]);  // returns ok + msg from procedure
    } catch (error) {
        console.error("Error sending message:", error);
        return res.status(500).json({ ok: false, msg: "An error occurred while sending the message" });
    }
});


router.post("/remove_message/:id",
  [mdw.is_logged_in], 
  async (req, res) => {
  try {
    let mid = req.params.id; 
    let con = await db();     
    await con.execute("CALL sp_message_remove(?)", [mid]);
    res.json({
      ok: true,
      msg: "Message has been deleted",
    });
  } catch (err) {
    console.error("Error in /remove_message:", err);
    res.status(500).json({
      ok: false,
      msg: "Internal server error",
    });
  }
});

module.exports = router;