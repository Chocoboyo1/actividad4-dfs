const Product = require("../models/Product");

// Crear producto
exports.createProduct = async (req, res) => {
  try {
    const { nombre, precio } = req.body;

    const product = new Product({
      nombre,
      precio,
      creadoPor: req.user.id // viene del middleware JWT
    });

    await product.save();
    res.status(201).json(product);

  } catch (error) {
    res.status(500).json({ message: "Error al crear producto", error });
  }
};

// Obtener todos los productos
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find()
      .populate("creadoPor", "email");

    res.json(products);

  } catch (error) {
    res.status(500).json({ message: "Error al obtener productos", error });
  }
};

// Obtener producto por ID
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate("creadoPor", "email");

    if (!product) {
      return res.status(404).json({ message: "Producto no encontrado" });
    }

    res.json(product);

  } catch (error) {
    res.status(500).json({ message: "Error al obtener producto", error });
  }
};

// Actualizar producto
exports.updateProduct = async (req, res) => {
  try {
    const { nombre, precio } = req.body;

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { nombre, precio },
      { new: true }
    );

    if (!product) {
      return res.status(404).json({ message: "Producto no encontrado" });
    }

    res.json(product);

  } catch (error) {
    res.status(500).json({ message: "Error al actualizar producto", error });
  }
};

// Eliminar producto
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Producto no encontrado" });
    }

    res.json({ message: "Producto eliminado correctamente" });

  } catch (error) {
    res.status(500).json({ message: "Error al eliminar producto", error });
  }
};
