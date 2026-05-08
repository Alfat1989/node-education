const pool = require("../db/connection");

const statusesService = {
  async getAllStatuses() {
    return await pool.execute(
      `SELECT id, name, label, color FROM project_statuses`,
    );
  },
};

module.exports = statusesService;
