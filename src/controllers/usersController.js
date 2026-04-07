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
};

export default authController;
