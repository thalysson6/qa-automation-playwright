// Semana 2 — dados de teste separados do código dos testes.
// Se um usuário mudar, você altera aqui num lugar só.

export interface Usuario {
  nome: string;
  senha: string;
}

export const usuarioPadrao: Usuario = {
  nome: 'standard_user',
  senha: 'secret_sauce',
};

export const usuarioSenhaErrada: Usuario = {
  nome: 'standard_user',
  senha: 'senha_errada',
};

// Usuário que a loja bloqueou: mesmo com a senha certa, não entra.
export const usuarioBloqueado: Usuario = {
  nome: 'locked_out_user',
  senha: 'secret_sauce',
};
