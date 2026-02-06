export default class BaseService {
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
