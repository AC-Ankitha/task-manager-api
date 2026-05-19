import { Injectable } from '@nestjs/common';

@Injectable()
export class TasksService {
private tasks: any[] = [];

  create(taskData: any) {
    const task = {
      id: this.tasks.length + 1,
      ...taskData,
    };

    this.tasks.push(task);

    return task;
  }

  findAll() {
    return this.tasks;
  }
}