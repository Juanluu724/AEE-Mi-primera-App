import BaseService from "./baseService.js";
import { Log } from "../models/log.js";

class LogService extends BaseService {
  constructor() {
    super(Log);
  }
}

export default new LogService();
