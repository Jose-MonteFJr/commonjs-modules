// Funções para lidar com o produto

const getProductFullName = async (codeId, productName) => {
  console.log(`\n`);

  console.log(`${codeId} -- ${productName}`);
};

const getProductLabel = async (productName) => {
  console.log(`\n`);

  console.log(`Product: ${productName}`);
};

// Exportar as funções
module.exports = {
  getProductFullName,
  getProductLabel,
};
