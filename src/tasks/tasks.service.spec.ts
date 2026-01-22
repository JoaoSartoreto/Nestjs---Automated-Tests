import { Test, TestingModule } from '@nestjs/testing';
import { TasksService } from './tasks.service';
import { NotFoundException, BadRequestException } from '@nestjs/common';

describe('TasksService', () => {
  let service: TasksService;

  // SETUP: Roda antes de CADA teste (it)
  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TasksService],
    }).compile();

    service = module.get<TasksService>(TasksService);
  });

  // TESTE 1: Verificar se o serviço existe
  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  // TESTE 2: Criação de tarefa (Caminho Feliz)
  it('should create a task', () => {
    const task = service.create({ title: 'Estudar NestJS' });
    
    expect(task).toHaveProperty('id');
    expect(task.title).toBe('Estudar NestJS');
    expect(task.done).toBe(false);
    expect(service.findAll()).toHaveLength(1); // Verifica se entrou no array
  });

  // TESTE 3: Buscar tarefa inexistente (Caminho Infeliz - Erro)
  it('should throw error if task not found', () => {
    // Quando testamos erros, encapsulamos a chamada numa função anônima
    expect(() => service.findOne(99)).toThrow(NotFoundException);
  });

  // TESTE 4: Regra de Negócio (Não concluir duas vezes)
  it('should not complete an already completed task', () => {
    const task = service.create({ title: 'Teste Regra' });
    
    // Primeira conclusão: Sucesso
    service.complete(task.id);
    expect(task.done).toBe(true);

    // Segunda conclusão: Deve falhar
    expect(() => service.complete(task.id)).toThrow(BadRequestException);
  });
});