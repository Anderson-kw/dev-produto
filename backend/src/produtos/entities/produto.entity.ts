import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Usuario } from '../../usuarios/entities/usuario.entity';

@Entity()
export class Produto {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nome: string;

  @Column('decimal')
  preco: number;

  @Column()
  descricao: string;

  @ManyToOne(() => Usuario, (usuario) => usuario.produtos)
  @JoinColumn({ name: 'usuarioId' })
  usuario: Usuario;
}
