import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

// Interface simples para nossa tarefa
export interface Task {
  id: number;
  title: string;
  done: boolean;
}

@Injectable()
export class TasksService {
  private tasks: Task[] = [];
  private idCounter = 1;

  create(createTaskDto: CreateTaskDto) {
    const newTask: Task = {
      id: this.idCounter++,
      title: createTaskDto.title, // Vamos assumir que o DTO tem 'title'
      done: false,
    };
    this.tasks.push(newTask);
    return newTask;
  }

  findAll() {
    return this.tasks;
  }

  findOne(id: number) {
    const task = this.tasks.find((t) => t.id === id);
    if (!task) {
      throw new NotFoundException(`Tarefa com ID ${id} não encontrada`);
    }
    return task;
  }

  complete(id: number) {
    const task = this.findOne(id); // Reusa a lógica de busca (e erro)
    
    if (task.done) {
      throw new BadRequestException('A tarefa já está concluída');
    }

    task.done = true;
    return task;
  }
}