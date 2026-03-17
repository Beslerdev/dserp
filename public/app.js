const api = "http://localhost:3000/api"

/* =========================
NAVEGACION
========================= */

function cargar(seccion){

const cont = document.getElementById("contenido")

/* =========================
DASHBOARD
========================= */

if(seccion==="dashboard"){

cont.innerHTML=`

<h2 class="text-2xl mb-6">Dashboard</h2>

<div class="grid grid-cols-3 gap-6 mb-6">

<div class="bg-white p-6 shadow rounded">
<h3 class="text-gray-500">Pedidos</h3>
<p id="total_pedidos" class="text-3xl font-bold">0</p>
</div>

<div class="bg-white p-6 shadow rounded">
<h3 class="text-gray-500">Producción</h3>
<p id="total_produccion" class="text-3xl font-bold">0</p>
</div>

<div class="bg-white p-6 shadow rounded">
<h3 class="text-gray-500">Pendientes</h3>
<p id="total_pendientes" class="text-3xl font-bold">0</p>
</div>

</div>

<table class="table-auto w-full bg-white shadow">

<thead>
<tr>
<th>Cliente</th>
<th>Producto</th>
<th>Pedido</th>
<th>Producido</th>
<th>Progreso</th>
<th>Acción</th>
</tr>
</thead>

<tbody id="tabla_dashboard"></tbody>

</table>
`

cargarDashboard()

}

/* =========================
CLIENTES
========================= */

if(seccion==="clientes"){

cont.innerHTML=`

<h2 class="text-2xl mb-6">Clientes</h2>

<div class="bg-white p-4 shadow mb-6">

<input id="cliente_nombre" placeholder="Nombre"
class="border p-2 mr-2">

<input id="cliente_tel" placeholder="Telefono"
class="border p-2 mr-2">

<input id="cliente_loc" placeholder="Localidad"
class="border p-2 mr-2">

<button onclick="guardarCliente()"
class="bg-green-600 text-white px-4 py-2 rounded">

Guardar

</button>

</div>

<table class="table-auto w-full bg-white shadow">

<thead>
<tr>
<th>Nombre</th>
<th>Telefono</th>
<th>Localidad</th>
</tr>
</thead>

<tbody id="tabla_clientes"></tbody>

</table>

`

cargarClientes()

}

/* =========================
PRODUCTOS
========================= */

if(seccion==="productos"){

cont.innerHTML=`

<h2 class="text-2xl mb-6">Productos</h2>

<div class="bg-white p-4 shadow mb-6">

<input id="prod_cultivo" placeholder="Cultivo"
class="border p-2 mr-2">

<input id="prod_variedad" placeholder="Variedad"
class="border p-2 mr-2">

<input id="prod_tratamiento" placeholder="Tratamiento"
class="border p-2 mr-2">

<button onclick="guardarProducto()"
class="bg-green-600 text-white px-4 py-2 rounded">

Guardar

</button>

</div>

<table class="table-auto w-full bg-white shadow">

<thead>
<tr>
<th>Cultivo</th>
<th>Variedad</th>
<th>Tratamiento</th>
</tr>
</thead>

<tbody id="tabla_productos"></tbody>

</table>

`

cargarProductos()

}

/* =========================
PEDIDOS
========================= */

if(seccion==="pedidos"){

cont.innerHTML=`

<h2 class="text-2xl mb-6">Pedidos</h2>

<div class="bg-white p-4 shadow mb-6">

<input id="pedido_cliente" placeholder="Cliente"
class="border p-2 mr-2">

<input id="pedido_producto" placeholder="Producto"
class="border p-2 mr-2">

<input id="pedido_cantidad" type="number" placeholder="Cantidad"
class="border p-2 mr-2">

<button onclick="guardarPedido()"
class="bg-green-600 text-white px-4 py-2 rounded">

Crear Pedido

</button>

</div>

<table class="table-auto w-full bg-white shadow">

<thead>
<tr>
<th>Cliente</th>
<th>Producto</th>
<th>Cantidad</th>
<th>Producido</th>
</tr>
</thead>

<tbody id="tabla_pedidos"></tbody>

</table>

`

cargarPedidos()

}

/* =========================
PRODUCCION
========================= */

if(seccion==="produccion"){

cont.innerHTML=`

<h2 class="text-2xl mb-6">Producción</h2>

<table class="table-auto w-full bg-white shadow">

<thead>
<tr>
<th>Cliente</th>
<th>Producto</th>
<th>Pedido</th>
<th>Producido</th>
<th>Acción</th>
</tr>
</thead>

<tbody id="tabla_produccion"></tbody>

</table>

`

cargarProduccion()

}

}

/* =========================
CLIENTES
========================= */

async function cargarClientes(){

const res = await fetch(api+"/clientes")
const data = await res.json()

const tabla=document.getElementById("tabla_clientes")

tabla.innerHTML=""

data.forEach(c=>{

tabla.innerHTML+=`

<tr>
<td>${c.nombre}</td>
<td>${c.telefono}</td>
<td>${c.localidad}</td>
</tr>

`

})

}

async function guardarCliente(){

const nombre=document.getElementById("cliente_nombre").value
const telefono=document.getElementById("cliente_tel").value
const localidad=document.getElementById("cliente_loc").value

await fetch(api+"/clientes",{
method:"POST",
headers:{'Content-Type':'application/json'},
body:JSON.stringify({nombre,telefono,localidad})
})

cargarClientes()

}

/* =========================
PRODUCTOS
========================= */

async function cargarProductos(){

const res = await fetch(api+"/productos")
const data = await res.json()

const tabla=document.getElementById("tabla_productos")

tabla.innerHTML=""

data.forEach(p=>{

tabla.innerHTML+=`

<tr>
<td>${p.cultivo}</td>
<td>${p.variedad}</td>
<td>${p.tratamiento}</td>
</tr>

`

})

}

async function guardarProducto(){

const cultivo=document.getElementById("prod_cultivo").value
const variedad=document.getElementById("prod_variedad").value
const tratamiento=document.getElementById("prod_tratamiento").value

await fetch(api+"/productos",{
method:"POST",
headers:{'Content-Type':'application/json'},
body:JSON.stringify({cultivo,variedad,tratamiento})
})

cargarProductos()

}

/* =========================
PEDIDOS
========================= */

async function cargarPedidos(){

const res = await fetch(api+"/pedidos")
const data = await res.json()

const tabla=document.getElementById("tabla_pedidos")

tabla.innerHTML=""

data.forEach(p=>{

tabla.innerHTML+=`

<tr>
<td>${p.cliente}</td>
<td>${p.producto}</td>
<td>${p.cantidad_pedida}</td>
<td>${p.cantidad_producida}</td>
</tr>

`

})

}

async function guardarPedido(){

const cliente=document.getElementById("pedido_cliente").value
const producto=document.getElementById("pedido_producto").value
const cantidad=document.getElementById("pedido_cantidad").value

await fetch(api+"/pedidos",{
method:"POST",
headers:{'Content-Type':'application/json'},
body:JSON.stringify({cliente,producto,cantidad})
})

cargarPedidos()

}

/* =========================
PRODUCCION
========================= */

async function cargarProduccion(){

const res = await fetch(api+"/pedidos")
const data = await res.json()

const tabla=document.getElementById("tabla_produccion")

tabla.innerHTML=""

data.forEach(p=>{

tabla.innerHTML+=`

<tr>

<td>${p.cliente}</td>
<td>${p.producto}</td>
<td>${p.cantidad_pedida}</td>
<td>${p.cantidad_producida}</td>

<td>

<button onclick="producir(${p.id},50)"
class="bg-green-600 text-white px-3 py-1 rounded">

+50

</button>

<button onclick="producir(${p.id},100)"
class="bg-green-700 text-white px-3 py-1 rounded">

+100

</button>

</td>

</tr>

`

})

}

async function producir(id,cantidad){

await fetch(api+"/pedidos/producir",{
method:"POST",
headers:{'Content-Type':'application/json'},
body:JSON.stringify({id,cantidad})
})

cargarProduccion()

}

/* =========================
DASHBOARD
========================= */

async function cargarDashboard(){

const res = await fetch(api+"/pedidos")
const data = await res.json()

let produccion=0
let pendientes=0

const tabla=document.getElementById("tabla_dashboard")

tabla.innerHTML=""

data.forEach(p=>{

produccion+=p.cantidad_producida

if(p.cantidad_producida<p.cantidad_pedida){
pendientes++
}

const progreso=Math.floor((p.cantidad_producida/p.cantidad_pedida)*100)

tabla.innerHTML+=`

<tr>

<td>${p.cliente}</td>
<td>${p.producto}</td>
<td>${p.cantidad_pedida}</td>
<td>${p.cantidad_producida}</td>

<td>

<div class="w-full bg-gray-200 rounded">

<div class="bg-green-500 text-xs text-white text-center rounded"
style="width:${progreso}%">

${progreso}%

</div>

</div>

</td>

<td>

<button onclick="producir(${p.id},50)"
class="bg-green-600 text-white px-2 py-1 rounded">

+50

</button>

<button onclick="producir(${p.id},100)"
class="bg-green-700 text-white px-2 py-1 rounded">

+100

</button>

</td>

</tr>

`

})

document.getElementById("total_pedidos").innerText=data.length
document.getElementById("total_produccion").innerText=produccion
document.getElementById("total_pendientes").innerText=pendientes

}

/* =========================
INICIO
========================= */

cargar("dashboard")