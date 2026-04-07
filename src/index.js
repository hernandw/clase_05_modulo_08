
import exphbs from 'express-handlebars'
import userRoutes from './routes/usersRoutes.js'
import db from './config/db.js'
import express from 'express'
import path from 'path'

const __dirname = path.resolve()
const app = express()

const PORT = process.env.PORT || 4007

//Midlewares
app.use(express.json())
app.use(express.urlencoded({extended: true}))

//Static Files
app.use(express.static(path.join(__dirname, 'src/public')))

//Sincronizar la BBDD
const connectDB = async()=>{
  try {
    await db.sync()
    console.log("✅ Base de Datos conectada")
  } catch (error) {
    console.error(error)
  }
}
connectDB()


//Configuración de handlebars
app.set("view engine", "hbs");
app.set("views", path.join(__dirname, "src/views"));

app.engine(
  "hbs",
  exphbs.engine({
    defaultLayout: "main",
    layoutDir: path.join(__dirname, "src/views/layouts"),
    extname: ".hbs",
  }),
);

//Rutas
app.use('/', userRoutes)

app.listen(PORT, ()=>{
  console.log(`🚀 Servidor activo en el puerto http://localhost:${PORT}`)
})