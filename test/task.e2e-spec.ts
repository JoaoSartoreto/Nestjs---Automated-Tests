import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../src/app.module'; // Importamos o módulo principal!

describe('TasksController (e2e)', () => {
  let app: INestApplication;

  // Antes de tudo, subimos a aplicação inteira
  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule], // Carrega TUDO (Controllers, Services, Pipes)
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  // Depois de tudo, encerramos a aplicação
  afterAll(async () => {
    await app.close();
  });

  // TESTE 1: Criar uma tarefa via POST
  it('/tasks (POST)', async () => {
    return request(app.getHttpServer())
      .post('/tasks')
      .send({ title: 'Tarefa E2E' }) // O corpo da requisição (JSON)
      .expect(201) // Esperamos Created
      .expect((res) => {
        // Validamos o retorno da API
        expect(res.body.title).toEqual('Tarefa E2E');
        expect(res.body).toHaveProperty('id');
        expect(res.body.done).toBe(false);
      });
  });

  // TESTE 2: Listar tarefas via GET
  it('/tasks (GET)', async () => {
    return request(app.getHttpServer())
      .get('/tasks')
      .expect(200) // OK
      .expect((res) => {
        // Como criamos uma tarefa no teste anterior, deve haver pelo menos uma aqui
        expect(Array.isArray(res.body)).toBe(true);
        expect(res.body.length).toBeGreaterThan(0);
        expect(res.body[0].title).toEqual('Tarefa E2E');
      });
  });
});