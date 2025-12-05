import express from 'express';
import { login, register } from '../controller/AuthController.js';

const Router = express.Router();

Router.post("/register",register);
Router.post("/login",login);

export default Router;