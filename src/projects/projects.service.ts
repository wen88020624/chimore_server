import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';

@Injectable()
export class ProjectsService {
  constructor(private readonly prisma: PrismaService) {}

  private readonly projectInclude = {
    category: true,
  } as const;

  async create(createProjectDto: CreateProjectDto) {
    const { categoryId, ...projectData } = createProjectDto;

    try {
      return await this.prisma.project.create({
        data: {
          ...projectData,
          category: {
            connect: { id: categoryId },
          },
        },
        include: this.projectInclude,
      });
    } catch (error) {
      this.handleKnownRequestError(error);
    }
  }

  async findAll(filters?: {
    categoryId?: string;
    status?: string;
    isFeatured?: boolean;
  }) {
    return this.prisma.project.findMany({
      where: {
        ...(filters?.categoryId && { categoryId: filters.categoryId }),
        ...(filters?.status && { status: filters.status }),
        ...(filters?.isFeatured !== undefined && {
          isFeatured: filters.isFeatured,
        }),
      },
      include: this.projectInclude,
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
    });
  }

  async findOne(id: string) {
    const project = await this.prisma.project.findUnique({
      where: { id },
      include: this.projectInclude,
    });

    if (!project) {
      throw new NotFoundException(`專案 ID ${id} 不存在`);
    }

    return project;
  }

  async update(id: string, updateProjectDto: UpdateProjectDto) {
    await this.findOne(id);

    const { categoryId, ...projectData } = updateProjectDto;

    try {
      return await this.prisma.project.update({
        where: { id },
        data: {
          ...projectData,
          ...(categoryId && {
            category: {
              connect: { id: categoryId },
            },
          }),
        },
        include: this.projectInclude,
      });
    } catch (error) {
      this.handleKnownRequestError(error);
    }
  }

  async remove(id: string) {
    await this.findOne(id);

    return this.prisma.project.delete({
      where: { id },
      include: this.projectInclude,
    });
  }

  private handleKnownRequestError(error: unknown): never {
    if (error instanceof PrismaClientKnownRequestError) {
      if (error.code === 'P2003') {
        throw new BadRequestException('指定的分類不存在');
      }
      if (error.code === 'P2025') {
        throw new NotFoundException('專案不存在');
      }
    }

    throw error;
  }
}
