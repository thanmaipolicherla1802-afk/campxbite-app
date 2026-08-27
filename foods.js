const router=require("express").Router();const db=require("../db");
router.get("/",async(req,res)=>{try{const [rows]=await db.query("SELECT id,name,description,price,category,image,emoji FROM foods WHERE available=1 ORDER BY id");res.json(rows)}catch(e){res.status(500).json({message:"Could not load foods"})}});
module.exports=router;