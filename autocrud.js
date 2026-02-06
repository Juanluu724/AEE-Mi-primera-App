import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const modelsDir = path.join(__dirname, "models");
const controllersDir = path.join(__dirname, "controllers");
const baseControllersDir = path.join(controllersDir, "base");
const servicesDir = path.join(__dirname, "services");
const routesDir = path.join(__dirname, "routes");

const pascalCase = (str) =>
  str.replace(/[-_](.)/g, (_, c) => c.toUpperCase()).replace(/^\w/, (c) => c.toUpperCase());

const ensureDir = (dir) => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
};

ensureDir(modelsDir);
ensureDir(controllersDir);
ensureDir(baseControllersDir);
ensureDir(servicesDir);
ensureDir(routesDir);

const baseServicePath = path.join(servicesDir, "baseService.js");
if (!fs.existsSync(baseServicePath)) {
  fs.writeFileSync(
    baseServicePath,
`export default class BaseService {
  constructor(model) {
    this.model = model;
  }

  findAll = (options = {}) => this.model.findAll(options);
  findById = (id) => this.model.findByPk(id);
  create = (data) => this.model.create(data);
  update = async (id, data) => {
    const record = await this.model.findByPk(id);
    if (!record) return null;
    await record.update(data);
    return record;
  };
  delete = async (id) => {
    const record = await this.model.findByPk(id);
    if (!record) return false;
    await record.destroy();
    return true;
  };
}
`
  );
}

const crudControllerPath = path.join(baseControllersDir, "CrudController.js");
if (!fs.existsSync(crudControllerPath)) {
  fs.writeFileSync(
    crudControllerPath,
`export default class CrudController {
  constructor(service) {
    this.service = service;
  }

  list = async (_req, res) => {
    try {
      const data = await this.service.findAll();
      res.json(data);
    } catch (error) {
      res.status(500).json({ message: "Error al obtener registros", error: error.message });
    }
  };

  getById = async (req, res) => {
    try {
      const item = await this.service.findById(req.params.id);
      if (!item) return res.status(404).json({ message: "No encontrado" });
      res.json(item);
    } catch (error) {
      res.status(500).json({ message: "Error al obtener registro", error: error.message });
    }
  };

  create = async (req, res) => {
    try {
      const created = await this.service.create(req.body);
      res.status(201).json(created);
    } catch (error) {
      res.status(500).json({ message: "Error al crear registro", error: error.message });
    }
  };

  update = async (req, res) => {
    try {
      const updated = await this.service.update(req.params.id, req.body);
      if (!updated) return res.status(404).json({ message: "No encontrado" });
      res.json(updated);
    } catch (error) {
      res.status(500).json({ message: "Error al actualizar registro", error: error.message });
    }
  };

  remove = async (req, res) => {
    try {
      const removed = await this.service.delete(req.params.id);
      if (!removed) return res.status(404).json({ message: "No encontrado" });
      res.json({ message: "Eliminado correctamente" });
    } catch (error) {
      res.status(500).json({ message: "Error al eliminar registro", error: error.message });
    }
  };
}
`
  );
}

const modelFiles = fs
  .readdirSync(modelsDir)
  .filter((file) => file.endsWith(".js") && file !== "index.js" && file !== "init-models.js");

const modelExportName = (filePath, fallback) => {
  const content = fs.readFileSync(filePath, "utf8");
  const named = content.match(/export\\s+const\\s+(\\w+)/);
  if (named) return named[1];
  const def = content.match(/export\\s+default\\s+(\\w+)/);
  if (def) return def[1];
  return pascalCase(fallback);
};

for (const file of modelFiles) {
  const baseName = path.basename(file, ".js");
  const resourcePascal = pascalCase(baseName);
  const modelName = modelExportName(path.join(modelsDir, file), resourcePascal);

  const serviceClass = `${resourcePascal}Service`;
  const servicePath = path.join(servicesDir, `${baseName}Service.js`);
  const serviceVar = serviceClass.charAt(0).toLowerCase() + serviceClass.slice(1);
  fs.writeFileSync(
    servicePath,
`import BaseService from "./baseService.js";
import { ${modelName} } from "../models/${file}";

class ${serviceClass} extends BaseService {
  constructor() {
    super(${modelName});
  }
}

export default new ${serviceClass}();
`
  );

  const baseControllerName = `${resourcePascal}BaseController`;
  const baseControllerPath = path.join(baseControllersDir, `${baseName}BaseController.js`);
  fs.writeFileSync(
    baseControllerPath,
`import CrudController from "./CrudController.js";
import ${serviceVar} from "../../services/${baseName}Service.js";

export default class ${baseControllerName} extends CrudController {
  constructor() {
    super(${serviceVar});
  }
}
`
  );

  const controllerName = `${resourcePascal}Controller`;
  const controllerPath = path.join(controllersDir, `${baseName}Controller.js`);
  if (!fs.existsSync(controllerPath)) {
    fs.writeFileSync(
      controllerPath,
`import ${baseControllerName} from "./base/${baseName}BaseController.js";

class ${controllerName} extends ${baseControllerName} {}

export default new ${controllerName}();
`
    );
  }

  const routePath = path.join(routesDir, `${baseName}Routes.js`);
  fs.writeFileSync(
    routePath,
`import { Router } from "express";
import controller from "../controllers/${baseName}Controller.js";

const router = Router();

router.get("/", controller.list);
router.get("/:id", controller.getById);
router.post("/", controller.create);
router.put("/:id", controller.update);
router.delete("/:id", controller.remove);

export default router;
`
  );
}

console.log("AutoCRUD generado correctamente.");
