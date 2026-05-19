import {
  Body,
  Controller,
  Get,
  Post,
} from '@nestjs/common';

import {
  ApiTags,
  ApiOperation,
  ApiResponse,
} from '@nestjs/swagger';

import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';

@ApiTags('tasks')
@Controller('tasks')
export class TasksController {

  constructor(private readonly tasksService: TasksService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new task' })

  @ApiResponse({
    status: 201,
    description: 'Task created successfully',
  })

  create(@Body() createTaskDto: CreateTaskDto) {
    return this.tasksService.create(createTaskDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all tasks' })

  @ApiResponse({
    status: 200,
    description: 'List of all tasks',
  })

  findAll() {
    return this.tasksService.findAll();
  }
}