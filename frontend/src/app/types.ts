export interface LoginResponse {
  access_token: string;
}
export interface Usuario {
  usuario: string;
  senha?: string;
}
export interface Produto {
  id?: number;
  nome: string;
  preco: number;
  descricao: string;
}