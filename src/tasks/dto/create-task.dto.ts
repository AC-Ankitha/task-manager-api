import { ApiProperty } from '@nestjs/swagger';

export class CreateTaskDto {

  @ApiProperty({
    example: 'Complete Swagger Assignment',
    description: 'Title of the task',
  })
  title: string;

  @ApiProperty({
    example: 'Finish NestJS Swagger implementation',
    description: 'Task description',
  })
  description: string;
}