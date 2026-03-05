import { IFileRepository } from '../../interfaces/repository/ifile.repository';
import { FileEntitie } from '../../entities/file.entitie';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class FileRepository implements IFileRepository {
  constructor(
    @InjectRepository(FileEntitie)
    private readonly repository: Repository<FileEntitie>,
  ) {}

  async create(filename: string, fileUrl: string): Promise<FileEntitie> {
    const file: FileEntitie = this.repository.create();
    file.filename = filename;
    file.fileUrl = fileUrl;
    return await this.repository.save(file);
  }

  async getByColumn(column: string, value: any): Promise<FileEntitie | null> {
    const file: FileEntitie | null = await this.repository.findOneBy({
      [column]: value,
    });
    return file;
  }

  async getByFilename(filename: string): Promise<FileEntitie | null> {
    return await this.getByColumn('filename', filename);
  }

  async get(id: number): Promise<FileEntitie | null> {
    return await this.getByColumn('id', id);
  }
  async delete(instance: FileEntitie): Promise<void> {
    await this.repository.remove(instance);
  }
}
