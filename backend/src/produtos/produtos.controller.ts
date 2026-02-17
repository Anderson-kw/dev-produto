import { Controller, Get, Post, Body, Delete, Param } from '@nestjs/common';
import { ProdutosService } from './produtos.service';
import { CreateProdutoDto } from './dto/create-produto.dto'; // (Se renomeou o arquivo)
import { Produto } from './entities/produto.entity';

@Controller('produtos')
export class ProdutosController {
  constructor(private readonly produtosService: ProdutosService) {}

  @Get()
  async findAll(): Promise<Produto[]> {
    return this.produtosService.findAll();
  }

  @Post()
  async criaProduto(@Body() dadosProduto: CreateProdutoDto): Promise<Produto> {
    const produto = new Produto();

    produto.nome = dadosProduto.nome;
    produto.preco = dadosProduto.preco;
    produto.descricao = dadosProduto.descricao;

    return this.produtosService.create(produto);
  }
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.produtosService.remove(+id); // O "+" converte texto para número
  }
}
