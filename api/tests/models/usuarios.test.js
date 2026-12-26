const { runModelCheck, closePool } = require("../runner");
const usuariosModel = require("../../models/usuarios");

async function main() {
  await runModelCheck("listar todos os usuarios", usuariosModel.all);

  await runModelCheck("buscar usuario existente (id 1)", usuariosModel.get, 1);

  await runModelCheck("buscar usuario inexistente (id 999999)", usuariosModel.get, 999999);

  // Descomente conforme implementar os metodos de escrita:
  // await runModelCheck("criar usuario", usuariosModel.create, {
  //   nome: "Usuario Teste",
  //   email: "usuario.teste@exemplo.com",
  //   senha_hash: "$2b$10$abcdefghijklmnopqrstuv0123456789012345678901234567899",
  // });
  // await runModelCheck("atualizar usuario", usuariosModel.put, 1, { nome: "Ana Silva Atualizada" });
  // await runModelCheck("deletar usuario", usuariosModel.delete, 999999);
}

main().finally(closePool);
