const express = require("express");
const router = express.Router();
const productController = require("../controllers/productController");
const auth = require("../middleware/auth");

router.get("/", auth, productController.index);
router.get("/create", auth, productController.create);
router.post("/create", auth, productController.store);
router.get("/:id/edit", auth, productController.edit);
router.post("/:id/edit", auth, productController.update);
router.get("/:id/delete", auth, productController.destroy);

module.exports = router;
