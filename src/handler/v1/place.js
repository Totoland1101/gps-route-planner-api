const { validateResult } = require("../../utils/validate_result");
const PlaceService = require("../../service/place");

const getSavedLocation = async (req, res) => {
  try {
    return validateResult.ok(res, {
      message: "Get saved place was success.",
      result: await PlaceService.getSavedLocation({}),
    });
  } catch (e) {
    return validateResult.error(res, e);
  }
};

const createSavedLocation = async (req, res) => {
  try {
    await PlaceService.createSavedLocation({ body: req.body });

    return validateResult.ok(res, {
      message: "Create saved place was success.",
    });
  } catch (e) {
    return validateResult.error(res, e);
  }
};

const deletedSavedLocation = async (req, res) => {
  try {
    await PlaceService.deletedSavedLocation(req.params.id);
    return validateResult.ok(res, {
      message: "Delete saved place was success.",
    });
  } catch (e) {
    return validateResult.error(res, e);
  }
};

module.exports = {
  getSavedLocation,
  createSavedLocation,
  deletedSavedLocation,
};
