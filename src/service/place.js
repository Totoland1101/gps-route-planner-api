const { sequelize } = require("../../models");
const { models } = sequelize;
const { Op } = require("sequelize");

const createSavedLocation = async ({ body }) => {
  const t = await sequelize.transaction();
  try {
    await models.CustomerSavedLocation.create(body, { transaction: t });
    await t.commit();
  } catch (e) {
    await t.rollback();
    throw e;
  }
};

const getSavedLocation = async () => {
  return await models.CustomerSavedLocation.findAll({
    raw: true,
    nest: true,
  });
};

const deletedSavedLocation = async (id) => {
  return await models.CustomerSavedLocation.destroy({
    where: { id },
  });
};
module.exports = {
  getSavedLocation,
  createSavedLocation,
  deletedSavedLocation,
};
