const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");
const app = express();
app.use(cors());
app.use(express.json());
const pool = new Pool({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT || 5432),
  database: process.env.DB_NAME || "microservice",
  user: process.env.DB_USER || "appuser",
  password: process.env.DB_PASSWORD || "apppassword"
});
app.get("/health", (_req,res)=>res.json({status:"ok",service:"backend"}));
app.get("/api/products", async (_req,res)=>{
  try { const result=await pool.query("SELECT id,name,price,created_at FROM products ORDER BY id"); res.json(result.rows); }
  catch(e){ console.error(e); res.status(500).json({error:"database error"}); }
});
module.exports={app,pool};
