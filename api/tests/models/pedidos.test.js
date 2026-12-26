const { runModelCheck, closePool } = require("../runner");
const pedidosModel = require("../../models/pedidos");

async function main() {
  await runModelCheck("listar todos os pedidos", pedidosModel.all);

  await runModelCheck("buscar pedido por id (id 1)", pedidosModel.get, 1);

  await runModelCheck("buscar pedido inexistente (id 999999)", pedidosModel.get, 999999);

  // Descomente conforme implementar os metodos de escrita:
  // await runModelCheck("criar pedido", pedidosModel.create, {
  //   usuarios_id: 1,
  //   item_id: 1,
  //   status: "pendente",
  //   valor_centavos: 1990,
  // });
  // await runModelCheck("atualizar pedido", pedidosModel.put, 1, { status: "cancelado" });
  // await runModelCheck("deletar pedido", pedidosModel.delete, 999999);
}

main().finally(closePool);
