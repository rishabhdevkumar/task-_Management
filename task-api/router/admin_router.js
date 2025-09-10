const express = require("express");
const router = express.Router();
const mdw = require("../middleware/auth.middleware");
const jwt = require("jsonwebtoken");
const db = require("../objects/db.objects");

// ----------------admin add endpoint -----------------

router.post('/add',
    async (req, res) => {
        let a = req.body;
        if (!a.name || !a.email || !a.password || !a.phone) {
            return res.json({ ok: false, msg: "All fields are required" });
        }
        try {
            const con = await db();
            const [result] = await con.execute("CALL sp_admin_add(?, ?, ?, ?)", [
                a.name,
                a.email,
                a.password,
                a.phone
            ]);

            return res.json(result[0][0]);
        } catch (error) {
            console.error("Error adding user:", error);
            return res.status(500).json({ ok: false, msg: "An error occurred while adding the user" });
        }
    });

// ----------------- authenticate endpoint -------------

router.post(
    '/authenticate',
    async (req, res) => {
        let u = req.body;
        if (!u.email || !u.password) {
            res.send("Email and Password are mandatory")
        } else {
            let con = await db();
            let data = await con.execute("CALL sp_admin_authenticate(?,?)",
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
// ----------------- update name endpoint -------------
router.post("/update_name_self", [mdw.is_logged_in],
    async (req, res) => {
        let aid = req.admin.id;
        let a = req.body;
        if (!a.name) {
            res, json({ ok: false, msg: "Name is Mandatory" })
        } else {
            let con = await db();
            let data = await con.execute(" CALL sp_admin_update_name_self(?, ?)", [
                aid, a.name
            ]);
            res.json(data[0][0]);
        }
    });
// ----------------update email self endpoint -----------------
router.post("/update_email_self", [mdw.is_logged_in],
    async (req, res) => {
        let aid = req.admin.id;
        let a = req.body;
        if (!a.email) {
            res, json({ ok: false, msg: "Email id is Mandatory" })
        } else {
            let con = await db();
            let data = await con.execute(" CALL sp_admin_update_email_self(?, ?)", [
                aid, a.email
            ]);
            res.json(data[0][0]);
        }
    });
// ----------------update password self endpoint -----------------
router.post("/update_password_self", [mdw.is_logged_in],
    async (req, res) => {
        let aid = req.admin.id;
        let a = req.body;
        if (!a.password) {
            res, json({ ok: false, msg: "password id is Mandatory" })
        } else {
            let con = await db();
            let data = await con.execute(" CALL sp_admin_update_password_self(?, ?)", [
                aid, a.password
            ]);
            res.json(data[0][0]);
        }
    });
// ----------------update phone self endpoint -----------------
router.post("/update_phone_self", [mdw.is_logged_in],
    async (req, res) => {
        let aid = req.admin.id;
        let a = req.body;
        if (!a.phone) {
            res, json({ ok: false, msg: "phone id is Mandatory" })
        } else {
            let con = await db();
            let data = await con.execute(" CALL sp_admin_update_phone_self(?, ?)", [
                aid, a.phone
            ]);
            res.json(data[0][0]);
        }
    });

module.exports = router;