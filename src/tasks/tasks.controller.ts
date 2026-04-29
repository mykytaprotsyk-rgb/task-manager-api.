import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Param,
  Query,
} from "@nestjs/common";
import { Task } from "./entities/task.entity";
import { CreateTaskDto } from "./dto/create-task.dto";

@Controller("tasks")
export class TasksController {
  // Тимчасове сховище задач у пам'яті
  private tasks: Task[] = [
    { 
      id: '1', 
      title: 'Зробити лабу', 
      description: 'Доробити Nest.js API', 
      status: 'pending', 
      priority: 'high', 
      createdAt: new Date().toISOString() 
    },
    { 
      id: '2', 
      title: 'Купити продукти', 
      description: 'Молоко, хліб', 
      status: 'in-progress', 
      priority: 'medium', 
      createdAt: new Date().toISOString() 
    },
    { 
      id: '3', 
      title: 'Відпочити', 
      description: 'Подивитись серіал', 
      status: 'done', 
      priority: 'low', 
      createdAt: new Date().toISOString() 
    }
  ];

  @Get()
  findAll(): Task[] {
    return this.tasks;
  }

  @Get("search")
  findByStatus(@Query("status") status?: string): Task[] {
    if (status) {
      return this.tasks.filter(t => t.status === status);
    }
    return this.tasks;
  }

  @Get(":id")
  findOne(@Param("id") id: string): Task | { message: string } {
    const task = this.tasks.find(t => t.id === id);
    return task ? task : { message: `Task with id ${id} not found` };
  }

  @Post()
  create(@Body() dto: CreateTaskDto): Task {
    const newTask: Task = {
      id: Date.now().toString(),
      title: dto.title,
      description: dto.description || '',
      status: 'pending', // за замовчуванням
      priority: dto.priority,
      createdAt: new Date().toISOString(),
    };
    this.tasks.push(newTask);
    return newTask;
  }

  @Delete(":id")
  remove(@Param("id") id: string): { message: string } {
    const index = this.tasks.findIndex(t => t.id === id);
    if (index !== -1) {
      this.tasks.splice(index, 1);
      return { message: `Task with id ${id} deleted successfully` };
    }
    return { message: `Task with id ${id} not found` };
  }
}