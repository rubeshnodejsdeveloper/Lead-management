const { Lead } = require("../models");

exports.getDashboard = async (
  req,
  res
) => {

  try {

    const userId =
      req.user.userId;

    const total =
      await Lead.count({
        where: { userId }
      });

    const newCount =
      await Lead.count({
        where: {
          userId,
          status: "New"
        }
      });

    const contacted =
      await Lead.count({
        where: {
          userId,
          status: "Contacted"
        }
      });

    const qualified =
      await Lead.count({
        where: {
          userId,
          status: "Qualified"
        }
      });

    const won =
      await Lead.count({
        where: {
          userId,
          status: "Won"
        }
      });

    const lost =
      await Lead.count({
        where: {
          userId,
          status: "Lost"
        }
      });

    res.json({
      totalLeads: total,
      new: newCount,
      contacted,
      qualified,
      won,
      lost
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};