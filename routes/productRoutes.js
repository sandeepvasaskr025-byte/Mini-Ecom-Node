const express = require("express");
const router = express.Router();
const {getAllProducts,getSingleProduct, addProducts, deleteProduct, updateProduct} = require('../controller/productController')
router.route("/products").get(getAllProducts).post(addProducts);
router.route("/product/:id").get(getSingleProduct).delete(deleteProduct).put(updateProduct);

module.exports = router;