import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type UserDocument = User & Document;

export enum UserRole {
    ADMIN = 'admin',
    USER = 'user'
}

@Schema({ timestamps: true })
export class User {
    toObject(): { [x: string]: any; password: any; } {
        throw new Error('Method not implemented.');
    }
    @Prop({ required: true, unique: true })
    username: string;
    @Prop({ required: true })
    password: string;
    @Prop({ required: true, enum: UserRole, default: UserRole.USER })
    role: UserRole;
}

export const UserSchema = SchemaFactory.createForClass(User);