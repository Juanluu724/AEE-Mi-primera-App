import CrudController from "./CrudController.js";
import productosService from "../../services/productosService.js";

export default class ProductosBaseController extends CrudController {
  constructor() {
    super(productosService);
  }
}
