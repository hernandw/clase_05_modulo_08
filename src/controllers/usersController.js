import User from "../models/Users.js";
import bcrypt from "bcryptjs";

//Mostrar la pagina de Inicio los formularios

/* export const home = (req, res)=>{
    res.render('home')
} */

const authController = {
  home: (req, res) => {
    res.render("home");
  },
  register: async (req, res) => {
    try {
      const { email, password } = req.body;
      //1. Generar el "salt" (nivel de seguridad, 10 es el maximo)
      const salt = await bcrypt.genSalt(10);

      //2. Hasheamos la contraseña
      const hashedPassword = await bcrypt.hash(password, salt);

      //3. Guardar la contraseña encriptada en la BBDD
      await User.create({
        email,
        password: hashedPassword,
      });
      //4.  renderizamos la vista de exito
      res.render("resultado", {
        mensaje: "!Usuario registrado con éxito! Ya puedes iniciar sesión",
        esExito: true,
      });
    } catch (error) {
      console.error(error);
      res.render("resultado", {
        mensaje: "Error al registrarse. Tal vez el correo ya existe",
        esExito: false,
      });
    }
  },
  login: async (req, res) => {
    try {
      const { email, password } = req.body;
      // 1. validar que el usuario existe en la BBDD
      const user = await User.findOne({ where: { email }, raw: true });
      //Si no existe el usuario
      if (!user) {
        return res.render("resultado", {
          mensaje: "Credenciales incorrectas",
          esExito: false,
        });
      }
      //Comparamos los password
      const isMath = await bcrypt.compare(password, user.password);
      if (isMath) {
        res.render("resultado", {
          mensaje: `¡Bienvenido al sistema ${user.email}! Tu contraseña es la correcta`,
          esExito: true,
        });
      } else {
        //contraseña equivocada
        res.render("resultado", {
          mensaje: "Credenciales incorrectas.",
          esExito: false,
        });
      }
    } catch (error) {
      console.error(error);
      res.status(500).send("Error interno del servidor");
    }
  },
};

export default authController;
