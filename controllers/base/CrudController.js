export default class CrudController {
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
