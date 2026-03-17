const express = require("express")
const sqlite3 = require("sqlite3").verbose()
const path = require("path")

const app = express()

app.use(express.json())

/* =========================
ARCHIVOS ESTÁTICOS
========================= */

app.use(express.static(path.join(__dirname, "public")))

/* 🔥 SOLUCIÓN RENDER */
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"))
})

/* =========================
BASE DE DATOS
========================= */

const db = new sqlite3.Database("./database.db")

db.serialize(()=>{

db.run(`
CREATE TABLE IF NOT EXISTS clientes(
id INTEGER PRIMARY KEY AUTOINCREMENT,
nombre TEXT,
telefono TEXT,
localidad TEXT
)
`)

db.run(`
CREATE TABLE IF NOT EXISTS productos(
id INTEGER PRIMARY KEY AUTOINCREMENT,
cultivo TEXT,
variedad TEXT,
tratamiento TEXT
)
`)

db.run(`
CREATE TABLE IF NOT EXISTS pedidos(
id INTEGER PRIMARY KEY AUTOINCREMENT,
cliente TEXT,
producto TEXT,
cantidad_pedida INTEGER,
cantidad_producida INTEGER DEFAULT 0
)
`)

})

/* =========================
CLIENTES
========================= */

app.get("/api/clientes",(req,res)=>{
db.all("SELECT * FROM clientes",(err,rows)=>{
if(err) return res.json([])
res.json(rows)
})
})

app.post("/api/clientes",(req,res)=>{
const {nombre,telefono,localidad}=req.body

db.run(
"INSERT INTO clientes(nombre,telefono,localidad) VALUES(?,?,?)",
[nombre,telefono,localidad],
()=>res.json({ok:true})
)
})

/* =========================
PRODUCTOS
========================= */

app.get("/api/productos",(req,res)=>{
db.all("SELECT * FROM productos",(err,rows)=>{
if(err) return res.json([])
res.json(rows)
})
})

app.post("/api/productos",(req,res)=>{
const {cultivo,variedad,tratamiento}=req.body

db.run(
"INSERT INTO productos(cultivo,variedad,tratamiento) VALUES(?,?,?)",
[cultivo,variedad,tratamiento],
()=>res.json({ok:true})
)
})

/* =========================
PEDIDOS
========================= */

app.get("/api/pedidos",(req,res)=>{
db.all("SELECT * FROM pedidos",(err,rows)=>{
if(err) return res.json([])
res.json(rows)
})
})

app.post("/api/pedidos",(req,res)=>{
const {cliente,producto,cantidad}=req.body

db.run(
"INSERT INTO pedidos(cliente,producto,cantidad_pedida) VALUES(?,?,?)",
[cliente,producto,cantidad],
()=>res.json({ok:true})
)
})

/* =========================
PRODUCCIÓN
========================= */

app.post("/api/pedidos/producir",(req,res)=>{
const {id,cantidad}=req.body

db.get(
"SELECT cantidad_pedida,cantidad_producida FROM pedidos WHERE id=?",
[id],
(err,row)=>{

if(!row) return res.json({error:true})

let nuevo = row.cantidad_producida + cantidad

if(nuevo > row.cantidad_pedida){
nuevo = row.cantidad_pedida
}

db.run(
"UPDATE pedidos SET cantidad_producida=? WHERE id=?",
[nuevo,id],
()=>res.json({ok:true})
)

})
})

/* =========================
SERVIDOR
========================= */

const PORT = process.env.PORT || 3000

app.listen(PORT,()=>{
console.log("DSERP funcionando en puerto " + PORT)
})