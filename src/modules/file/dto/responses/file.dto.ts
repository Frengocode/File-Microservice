import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber, IsDate } from 'class-validator';
import { FileEntitie } from '../../entities/file.entitie';

export class FileDTO {
  @ApiProperty({
    title: 'id',
    description: 'id of file object',
    type: 'number',
    example: 0,
  })
  @IsNumber()
  public id: number;

  @ApiProperty({
    title: 'filename',
    description: 'filename of file object',
    type: 'string',
    example: 'fsdfi3jj329.jpg',
  })
  @IsString()
  public filename: string;

  @ApiProperty({
    title: 'fileUrl',
    description: 'fileUrl of file object',
    type: 'string',
    example: 'http://localhost:3000/get/file/fi3iifjfj.jpg',
  })
  public fileUrl: string;

  @ApiProperty({
    title: 'createdAt',
    description: 'when file was created',
    type: 'string',
    example: '2020-01-01',
  })
  @IsDate()
  public createdAt: Date;

  @ApiProperty({
    title: 'updateAt',
    description: 'when file was updated',
    type: 'string',
    example: '2020-01-01',
  })
  @IsDate()
  public updatedAt: Date;

  static mapper(entitie: FileEntitie): FileDTO {
    return {
      id: entitie.id,
      filename: entitie.filename,
      fileUrl: entitie.fileUrl,
      createdAt: entitie.createdAt,
      updatedAt: entitie.updatedAt,
    };
  }
}
