const { Lead } = require("../models");
const { Op } = require("sequelize");

exports.createLead = async (req, res) => {

  try {

    const lead = await Lead.create({
      ...req.body,
      userId: req.user.userId
    });

    res.status(201).json({
      success: true,
      data: lead
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

exports.getLeads = async (req, res) => {

  try {

    const {
      search,
      status,
      page = 1,
      limit = 10
    } = req.query;

    const offset =
      (page - 1) * limit;

    let where = {
      userId: req.user.userId
    };

    if (status) {
      where.status = status;
    }

    if (search) {

      where[Op.or] = [

        {
          name: {
            [Op.iLike]: `%${search}%`
          }
        },

        {
          company: {
            [Op.iLike]: `%${search}%`
          }
        },

        {
          email: {
            [Op.iLike]: `%${search}%`
          }
        },

        {
          phone: {
            [Op.iLike]: `%${search}%`
          }
        }

      ];

    }

    const leads =
      await Lead.findAndCountAll({
        where,
        offset,
        limit,
        order: [
          ["createdAt", "DESC"]
        ]
      });

    res.json({
      success: true,
      total: leads.count,
      data: leads.rows
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};

exports.getLeadById = async (req, res) => {

  try {

    const lead =
      await Lead.findOne({
        where: {
          id: req.params.id,
          userId: req.user.userId
        }
      });

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: "Lead not found"
      });
    }

    res.json({
      success: true,
      data: lead
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};

exports.updateLead = async (req, res) => {

  try {

    const lead =
      await Lead.findOne({
        where: {
          id: req.params.id,
          userId: req.user.userId
        }
      });

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: "Lead not found"
      });
    }

    await lead.update(req.body);

    res.json({
      success: true,
      data: lead
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};

exports.deleteLead = async (req, res) => {

  try {

    const lead =
      await Lead.findOne({
        where: {
          id: req.params.id,
          userId: req.user.userId
        }
      });

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: "Lead not found"
      });
    }

    await lead.destroy();

    res.json({
      success: true,
      message: "Lead deleted"
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};