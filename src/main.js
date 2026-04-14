const product = require("./services/products"); // Importar as funções
const statusAPI = require("./services/config");

const main = async () => {
  console.log("Carrinho de compras:");
  product.getProductFullName(48, "Rubber's duck");
  product.getProductFullName(26, "Keyboard");

  product.getProductLabel("Mouse");

  console.log(statusAPI.devArea.version);
  console.log(statusAPI.client.device);
};

main();
