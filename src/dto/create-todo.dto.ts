import { IsNotEmpty, IsString} from 'class-validator';

export class CreateTodoDto {
  @IsString()
  @IsNotEmpty()
  readonly title: string;

  @IsString()
  readonly content: string;

  @IsString()
  readonly status: string;
}