const { getDashboardStats } = require('../services/dashboardService');

async function fetchDashboardStats(_req, res, next) {
  try {
    const data = await getDashboardStats();
    res.json(data);
  } catch (error) {
    next(error);
  }
}

module.exports = { fetchDashboardStats };
