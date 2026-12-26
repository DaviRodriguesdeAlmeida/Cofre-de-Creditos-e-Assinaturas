const { runModelCheck, closePool } = require("../runner");
const itensModel = require("../../models/itens");

async function main() {
  // await runModelCheck("listar todos os itens ativos", itensModel.all);

  // await runModelCheck("buscar item existente (id 1)", itensModel.get, 9);

  // await runModelCheck("buscar item inexistente (id 999999)", itensModel.get, 999999);
  
  // await runModelCheck("criar item", itensModel.create, {
  //   nome:"TenisDoDaviTeste001",
  //   tipo:"Tenis",
  //   preco_centavos:"20000",
  // });

  // Descomente conforme implementar os metodos de escrita:
  // await runModelCheck("criar item", itensModel.create, {
  //   nome: "Pacote Teste",
  //   tipo: "pacote_creditos",
  //   preco_centavos: 1000,
  //   creditos: 25,
  //   ativo: true,
  // });
  // await runModelCheck("atualizar item", itensModel.put, 1, { preco_centavos: 2490 });
  await runModelCheck("deletar item", itensModel.delete, 10);
}

main().finally(closePool);
