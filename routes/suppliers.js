const express = require("express");
const router = express.Router();
const supplierController = require("../controllers/supplierController");
const auth = require("../middleware/auth");

router.get("/", auth, supplierController.index);
router.get("/new", auth, supplierController.create);
router.post("/new", auth, supplierController.store);
router.get("/:id/edit", auth, supplierController.edit);
router.post("/:id/edit", auth, supplierController.update);
router.get("/:id/delete", auth, supplierController.destroy);

module.exports = router;
