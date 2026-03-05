import {
  Controller,
  Inject,
  Param,
  Get,
  Post,
  UploadedFile,
  UseInterceptors,
  Delete,
  StreamableFile,
} from '@nestjs/common';
import {
  type ICreateFileUseCase,
  CREATE_FILE_USE_CASE,
} from './interfaces/use-cases/icreate.file.use-case';
import {
  type IGetFileUseCase,
  GET_FILE_USE_CASE,
} from './interfaces/use-cases/iget.file.use-case';
import {
  type IDeleteFileUseCase,
  DELETE_FILE_USE_CASE,
} from './interfaces/use-cases/idelete.file.use-case';
import { FileDTO } from './dto/responses/file.dto';
import { ApiBody, ApiConsumes, ApiResponse } from '@nestjs/swagger';
import { FileInterceptor } from '@nestjs/platform-express';
import {
  type IGetFileStreamUseCase,
  GET_FILE_STREAM_USE_CASE,
} from './interfaces/use-cases/iget.file.stream.use-case';

@Controller('file/service/api/v1')
export class FileController {
  constructor(
    @Inject(CREATE_FILE_USE_CASE)
    private readonly createFileUserCase: ICreateFileUseCase,

    @Inject(GET_FILE_USE_CASE)
    private readonly getFileUseCase: IGetFileUseCase,

    @Inject(DELETE_FILE_USE_CASE)
    private readonly deleteFileUserCaes: IDeleteFileUseCase,

    @Inject(GET_FILE_STREAM_USE_CASE)
    private readonly getFileStreamUseCase: IGetFileStreamUseCase,
  ) {}

  @Post('/create')
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      required: ['file'],
      properties: {
        file: {
          type: 'string',
          format: 'binary',
        },
      },
    },
  })
  @ApiResponse({
    type: FileDTO,
  })
  @UseInterceptors(FileInterceptor('file'))
  async uploadFileEndPoint(
    @UploadedFile() file: Express.Multer.File,
  ): Promise<FileDTO | never> {
    return await this.createFileUserCase.execute(file);
  }

  @Get('/get/:id')
  @ApiResponse({
    type: FileDTO,
  })
  async getFile(@Param('id') id: number): Promise<FileDTO | never> {
    return await this.getFileUseCase.execute(id);
  }

  @Delete('/delete/:id')
  @ApiResponse({
    type: FileDTO,
  })
  async deleteFile(@Param('id') id: number): Promise<FileDTO | never> {
    return await this.deleteFileUserCaes.execute(id);
  }

  @Get('/file/stream/:filename')
  @ApiResponse({
    schema: {
      type: 'string',
      format: 'binary',
    },
  })
  async getFileStream(
    @Param('filename') filename: string,
  ): Promise<StreamableFile | never> {
    const stream = await this.getFileStreamUseCase.execute(filename);
    return new StreamableFile(stream);
  }
}
