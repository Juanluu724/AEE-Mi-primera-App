import BaseService from "./baseService.js";
import { Productos } from "../models/productos.js";

class ProductosService extends BaseService {
  constructor() {
    super(Productos);
  }
}

export default new ProductosService();
