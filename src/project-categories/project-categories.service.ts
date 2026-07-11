import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProjectCategoryDto } from './dto/create-project-category.dto';
import { UpdateProjectCategoryDto } from './dto/update-project-category.dto';

@Injectable()
export class ProjectCategoriesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createProjectCategoryDto: CreateProjectCategoryDto) {
    return this.prisma.projectCategory.create({
      data: createProjectCategoryDto,
    });
  }

  async findAll() {
    return this.prisma.projectCategory.findMany({
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'asc' }],
    });
  }

  async findOne(id: string) {
    const category = await this.prisma.projectCategory.findUnique({
      where: { id },
    });

    if (!category) {
      throw new NotFoundException(`分類 ID ${id} 不存在`);
    }

    return category;
  }

  async update(id: string, updateProjectCategoryDto: UpdateProjectCategoryDto) {
    await this.findOne(id);

    return this.prisma.projectCategory.update({
      where: { id },
      data: updateProjectCategoryDto,
    });
  }

  async remove(id: string) {
    await this.findOne(id);

    const projectCount = await this.prisma.project.count({
      where: { categoryId: id },
    });

    if (projectCount > 0) {
      throw new BadRequestException('此分類下仍有專案，請先移動或刪除專案');
    }

    return this.prisma.projectCategory.delete({
      where: { id },
    });
  }
}
