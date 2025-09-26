import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Todo, TodoDocument } from '../schema/todo-schema';
import { CreateTodoDto } from '../dto/create-todo.dto';
import { UpdateTodoDto } from '../dto/update-todo.dto';    

@Injectable()
export class TodoService {
    constructor(@InjectModel(Todo.name) private todoModel: Model<TodoDocument>) {}

    async create(createTodoDto: CreateTodoDto): Promise<Todo> {
        const createdTodo = new this.todoModel(createTodoDto);
        return createdTodo.save();
    }

    async findAll(limit=10, offset=0, search='') {
        const filter = search ? { title: new RegExp(search, 'i') } : {};

        const [items, total] = await Promise.all([
            this.todoModel.find(filter).skip(offset).limit(limit).exec(),
            this.todoModel.countDocuments(filter).exec()
        ]);

        return {
            statusCode: 200,
            data:{items},
            meta: {total, 
                limit, 
                offset, 
                totalPages: Math.ceil(total / limit)},
        };
    }

    async findOne(id: string): Promise<Todo | null> {
        return this.todoModel.findById(id).exec();
    }

    async update(id: string, updateTodoDto: UpdateTodoDto): Promise<Todo | null> {
        return this.todoModel.findByIdAndUpdate(id, updateTodoDto, { new: true }).exec();
    }
    
    async remove(id: string): Promise<Todo | null> {
        return this.todoModel.findByIdAndDelete(id).exec();
    }
}
