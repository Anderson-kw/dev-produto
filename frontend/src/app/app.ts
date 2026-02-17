import { Component, OnInit, inject } from '@angular/core'; // <--- Adicionei OnInit
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from './services/auth.service';
import { ProdutosService } from './services/produtos.service';
import { Produto, Usuario } from './types';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html', // ou './app.html' se for o seu caso
  styleUrl: './app.css',
})
export class AppComponent implements OnInit {
  // <--- Implementa OnInit
  authService = inject(AuthService);
  produtosService = inject(ProdutosService);

  usuario: Usuario = { usuario: '', senha: '' };
  novoProduto: Produto = { nome: '', preco: 0, descricao: '' };

  listaProdutos: Produto[] = [];
  logado = false;

  // OnInit: Roda AUTOMATICAMENTE quando a tela abre
  ngOnInit() {
    this.checarLogin();
  }

  checarLogin() {
    this.logado = this.authService.estaLogado();
    if (this.logado) {
      this.atualizarLista(); // <--- Busca os produtos imediatamente
    }
  }

  fazerLogin() {
    this.authService.login(this.usuario).subscribe({
      next: () => {
        this.checarLogin(); // Atualiza estado e busca lista
      },
      error: () => alert('Erro no login!'),
    });
  }

  sair() {
    this.authService.logout();
    this.logado = false;
    this.listaProdutos = [];
  }

  atualizarLista() {
    this.produtosService.listar().subscribe({
      next: (dados) => (this.listaProdutos = dados),
      error: (erro) => console.error('Erro ao buscar produtos:', erro),
    });
  }

  cadastrarProduto() {
    const produtoParaEnviar = {
      ...this.novoProduto,
      preco: Number(this.novoProduto.preco),
    };

    this.produtosService.criar(produtoParaEnviar).subscribe({
      next: () => {
        alert('Produto salvo com sucesso! 💾');
        this.novoProduto = { nome: '', preco: 0, descricao: '' };
        this.atualizarLista();
      },
      error: (erro) => {
        console.error(erro);
        alert('Erro ao salvar produto.');
      },
    });
  }

  excluirProduto(id: number) {
    if (confirm('Tem certeza que deseja apagar?')) {
      this.produtosService.deletar(id).subscribe(() => {
        this.atualizarLista();
      });
    }
  }
}
