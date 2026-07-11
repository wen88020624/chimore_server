import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsOptional, IsString, Min } from 'class-validator';

export class CreateProjectCategoryDto {
  @ApiProperty({
    description: '分類名稱',
    example: '新北市都市更新',
  })
  @IsString()
  title: string;

  @ApiPropertyOptional({
    description: '分類排序',
    example: 1,
    default: 0,
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  sortOrder?: number;
}
