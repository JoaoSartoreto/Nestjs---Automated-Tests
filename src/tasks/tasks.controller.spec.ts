import { Test, TestingModule } from '@nestjs/testing';
import { TasksController } from './tasks.controller';
import { TasksService } from './tasks.service';

describe('TasksController', () => {
  let controller: TasksController;
  let service: TasksService;

  // 1. O Mock: Definimos o que o service "fingido" vai responder
  const mockTasksService = {
    create: jest.fn((dto) => {
      return { id: 1, ...dto, done: false };
    }),
    findAll: jest.fn(() => {
      return [{ id: 1, title: 'Teste Mock', done: false }];
    }),
    complete: jest.fn((id) => {
      return { id, title: 'Teste Mock', done: true };
    }),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TasksController],
      providers: [
        {
          provide: TasksService,
          useValue: mockTasksService, // <--- Aqui injetamos o impostor!
        },
      ],
    }).compile();

    controller = module.get<TasksController>(TasksController);
    service = module.get<TasksService>(TasksService);
  });

  it('deve estar definido', () => {
    expect(controller).toBeDefined();
  });

  // Teste de criação
  it('create() deve chamar o serviço e retornar a tarefa', () => {
    const dto = { title: 'Nova Tarefa' };
    
    // Ação
    const result = controller.create(dto);

    // Verificações
    expect(result).toEqual({ id: 1, title: 'Nova Tarefa', done: false });
    
    // Espionagem: Garantimos que o controller chamou o serviço com os dados certos
    expect(mockTasksService.create).toHaveBeenCalledWith(dto);
  });

  // Teste de listagem
  it('findAll() deve retornar uma lista de tarefas', () => {
    expect(controller.findAll()).toEqual([{ id: 1, title: 'Teste Mock', done: false }]);
    expect(mockTasksService.findAll).toHaveBeenCalled();
  });
});