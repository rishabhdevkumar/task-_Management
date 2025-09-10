const express = require("express");
const router = express.Router();
const mdw = require("../middleware/auth.middleware");
const db = require("../objects/db.objects");


router.post('/add',
    async (req, res) => {
        let p = req.body;
    if (!p.title || !p.name) {
        return res.json({ ok: false, msg: "All fields are required" });
    }
    try {
        const con = await db();
        const [result] = await con.execute("CALL sp_project_add(?, ?)", [
            p.title,
            p.name
        ]);

        return res.json(result[0][0]);
    } catch (error) {
        console.error("Error adding user:", error);
        return res.status(500).json({ ok: false, msg: "An error occurred while adding the user" });
    }
});

router.post("/getall",
    async(req,res) =>{
        const con = await db();
        let data = await con.execute("CALL sp_project_getall", [])
        res.json(data[0][0]);
    }
);

router.post("/update",
    async(req,res) =>{
        let p = req.body;
        if(!p.id || !p.title || !p.name){
            return res.json({ok: false, msg: "This fields are mandatory"});
        }
        try{
            let con = await db();
            let data = await con.execute("CALL sp_project_update(?,?,?)",[p.id, p.title, p.name]);
            res.json(data[0][0]);
        }
        catch(error){
            console.log(error, "this error is comming in database");
            res.json({
                ok: false,
                msg: "internal error"
            })
        }
    }
)

router.post("/remove/:id",
    async(req,res)=>{
        let pid = req.params.id;
        let con = await db();
        await con.execute("CALL sp_project_remove(?)",[pid]);
        res.json({
            ok: true,
            msg: "project delete successfully"
        })
    }
)

// router.post("/get_self",
//     async(req,res) =>{
//         let pid = req.project.id;
//         let con = await db();
//         let data = await con.execute("CALL sp_get_self(?)",[pid]);
//         res.json(data[0][0])
//     }
// )

module.exports = router;