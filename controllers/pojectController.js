const projectService = require("../services/projectService");

const getProjects = async (req, res, next) => {
  try {
    const [rows] = await projectService.getAllProjects();
    res.json({ success: true, data: rows });
  } catch (error) {
    next(error);
  }
};

module.exports = { getProjects };
