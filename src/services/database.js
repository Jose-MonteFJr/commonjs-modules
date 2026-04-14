// Export defalt

exports.connectToDataBase = async (dbName) => {
  console.log(`Se conectando ao banco: ${dbName}...`);
};

exports.disconnectDatabase = async () => {
  console.log(`Desconectando do banco...`);
};
