const router =
require("express").Router();

const auth =
require("../middleware/auth.middleware");

const controller =
require("../controllers/lead.controller");

router.use(auth);

router.post("/", controller.createLead);

router.get("/", controller.getLeads);

router.get("/:id", controller.getLeadById);

router.put("/:id", controller.updateLead);

router.delete("/:id", controller.deleteLead);

module.exports = router;