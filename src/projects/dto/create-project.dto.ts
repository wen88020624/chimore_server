import {
  IsString,
  IsOptional,
  IsBoolean,
  IsInt,
  Min,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateProjectDto {
  @ApiProperty({
    description: '專案 ID（唯一識別碼）',
    example: 'wugu',
  })
  @IsString()
  id: string;

  @ApiProperty({
    description: '分類 ID',
    example: 'cat-new-taipei-urban',
  })
  @IsString()
  categoryId: string;

  @ApiProperty({
    description: '專案標題',
    example: '新北市五股區中興段777地號',
  })
  @IsString()
  title: string;

  @ApiPropertyOptional({
    description: '專案說明',
    example: '本案位於新北市五股區中興段...',
    default: '',
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({
    description: '圖片路徑或 base64 data URL',
    example: '/projectInHome1.711722d8.jpg',
    default: '',
  })
  @IsOptional()
  @IsString()
  imageUrl?: string;

  @ApiPropertyOptional({
    description: '實施者',
    example: '奇茂建設',
    default: '',
  })
  @IsOptional()
  @IsString()
  client?: string;

  @ApiPropertyOptional({
    description: '基地位置',
    example: '新北市五股區',
    default: '',
  })
  @IsOptional()
  @IsString()
  siteLocation?: string;

  @ApiPropertyOptional({
    description: '基地面積',
    example: '1,500平方公尺',
    default: '',
  })
  @IsOptional()
  @IsString()
  siteArea?: string;

  @ApiPropertyOptional({
    description: '專案特色',
    example: '完善的公共設施、綠化空間及智能家居設計',
    default: '',
  })
  @IsOptional()
  @IsString()
  features?: string;

  @ApiPropertyOptional({
    description: '狀態（自由文字）',
    example: '審議通過',
    default: '',
  })
  @IsOptional()
  @IsString()
  status?: string;

  @ApiPropertyOptional({
    description: '是否為精選案例',
    example: false,
    default: false,
  })
  @IsOptional()
  @IsBoolean()
  isFeatured?: boolean;

  @ApiPropertyOptional({
    description: '同分類內排序',
    example: 0,
    default: 0,
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  sortOrder?: number;
}
