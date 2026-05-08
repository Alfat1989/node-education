const statusesService = require("../services/statusesService");

const getStatuses = async (req, res, next) => {
  try {
    const [rows] = await statusesService.getAllStatuses();
    res.json({ success: true, data: rows });
  } catch (error) {
    next(error);
  }
};

module.exports = { getStatuses };
