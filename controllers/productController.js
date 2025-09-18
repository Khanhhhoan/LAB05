const Product = require("../models/Product");
const Supplier = require("../models/Supplier");

exports.index = async (req, res) => {
  const products = await Product.find().populate("supplier");
  res.render("products/index", { 
    products, 
    user: req.session.user // 👈 truyền user vào view
  });
};

exports.create = async (req, res) => {
  const suppliers = await Supplier.find();
  res.render("products/form", { 
    product: {}, 
    suppliers,
    user: req.session.user
  });
};

exports.store = async (req, res) => {
  await Product.create(req.body);
  res.redirect("/products");
};

exports.edit = async (req, res) => {
  const product = await Product.findById(req.params.id);
  const suppliers = await Supplier.find();
  res.render("products/form", { 
    product, 
    suppliers,
    user: req.session.user
  });
};

exports.update = async (req, res) => {
  await Product.findByIdAndUpdate(req.params.id, req.body);
  res.redirect("/products");
};

exports.destroy = async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.redirect("/products");
};
