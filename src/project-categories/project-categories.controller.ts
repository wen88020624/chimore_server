import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import {
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { CreateProjectCategoryDto } from './dto/create-project-category.dto';
import { UpdateProjectCategoryDto } from './dto/update-project-category.dto';
import { ProjectCategoriesService } from './project-categories.service';

@ApiTags('案例分類管理')
@Controller('project-categories')
export class ProjectCategoriesController {
  constructor(
    private readonly projectCategoriesService: ProjectCategoriesService,
  ) {}

  @ApiOperation({ summary: '建立新分類' })
  @ApiResponse({ status: 201, description: '分類建立成功' })
  @Post()
  create(@Body() createProjectCategoryDto: CreateProjectCategoryDto) {
    return this.projectCategoriesService.create(createProjectCategoryDto);
  }

  @ApiOperation({ summary: '取得所有分類' })
  @ApiResponse({ status: 200, description: '成功取得分類列表' })
  @Get()
  findAll() {
    return this.projectCategoriesService.findAll();
  }

  @ApiOperation({ summary: '取得單一分類' })
  @ApiParam({ name: 'id', description: '分類 UUID' })
  @ApiResponse({ status: 200, description: '成功取得分類' })
  @ApiResponse({ status: 404, description: '分類不存在' })
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.projectCategoriesService.findOne(id);
  }

  @ApiOperation({ summary: '更新分類' })
  @ApiParam({ name: 'id', description: '分類 UUID' })
  @ApiResponse({ status: 200, description: '分類更新成功' })
  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() updateProjectCategoryDto: UpdateProjectCategoryDto,
  ) {
    return this.projectCategoriesService.update(id, updateProjectCategoryDto);
  }

  @ApiOperation({ summary: '刪除分類' })
  @ApiParam({ name: 'id', description: '分類 UUID' })
  @ApiResponse({ status: 200, description: '分類刪除成功' })
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.projectCategoriesService.remove(id);
  }
}
