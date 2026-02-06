import CrudController from "./CrudController.js";
import logService from "../../services/logService.js";

export default class LogBaseController extends CrudController {
  constructor() {
    super(logService);
  }
}
