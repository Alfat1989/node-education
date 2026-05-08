const pool = require("../db/connection");

const projectService = {
  async getAllProjects() {
    return await pool.execute(
      `SELECT projects.id, projects.name, status, ps.name AS status_name, ps.label AS status_title, description FROM projects JOIN project_statuses ps ON projects.status = ps.id`,
    );
  },
};

module.exports = projectService;
