import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const seedCategories = [
  { key: 'new-taipei', title: '新北市都市更新', sortOrder: 1 },
  { key: 'taipei', title: '台北市都市更新', sortOrder: 2 },
] as const;

const seedProjects = [
  {
    categoryKey: 'new-taipei',
    title: '新北市五股區審議大會通過',
    description:
      '賀擬訂新北市五股區中興段777地號(原更寮段褒子寮小段73-4地號)等9筆(原5筆)土地都市更新事業計畫案 審議大會通過',
    imageUrl: '/assets/projectInHome1.jpg',
    client: '新北市政府',
    siteLocation: '新北市五股區',
    siteArea: '—',
    features: '都市更新事業計畫案',
    status: '審議通過',
    isFeatured: true,
    sortOrder: 1,
  },
  {
    categoryKey: 'new-taipei',
    title: '新北市中和區審議大會通過',
    description:
      '賀擬訂新北市中和區健康段954地號等7筆土地都市更新事業計畫案 審議通過',
    imageUrl: '/assets/projectInHome2.jpg',
    client: '新北市政府',
    siteLocation: '新北市中和區',
    siteArea: '—',
    features: '都市更新事業計畫案',
    status: '審議通過',
    isFeatured: true,
    sortOrder: 2,
  },
  {
    categoryKey: 'new-taipei',
    title: '五股區中興段都市更新事業計畫案',
    description: '五股區中興段都市更新事業計畫編撰與審議協助。',
    imageUrl: '/assets/projectInHome1.jpg',
    client: '地主聯合籌備組',
    siteLocation: '新北市五股區中興段',
    siteArea: '—',
    features: '事業計畫編撰',
    status: '執行中',
    isFeatured: false,
    sortOrder: 3,
  },
  {
    categoryKey: 'new-taipei',
    title: '中和區健康段都市更新事業計畫案',
    description: '中和區健康段都市更新事業計畫編撰與審議協助。',
    imageUrl: '/assets/projectInHome2.jpg',
    client: '地主聯合籌備組',
    siteLocation: '新北市中和區健康段',
    siteArea: '—',
    features: '事業計畫編撰',
    status: '執行中',
    isFeatured: false,
    sortOrder: 4,
  },
  {
    categoryKey: 'new-taipei',
    title: '板橋區○○段都市更新評估案',
    description: '都市更新可行性評估與權利變換試算。',
    imageUrl: '',
    client: '—',
    siteLocation: '新北市板橋區',
    siteArea: '—',
    features: '可行性評估',
    status: '評估中',
    isFeatured: false,
    sortOrder: 5,
  },
  {
    categoryKey: 'new-taipei',
    title: '三重區○○段事業計畫編撰案',
    description: '三重區都市更新事業計畫編撰。',
    imageUrl: '',
    client: '—',
    siteLocation: '新北市三重區',
    siteArea: '—',
    features: '事業計畫編撰',
    status: '規劃中',
    isFeatured: false,
    sortOrder: 6,
  },
  {
    categoryKey: 'taipei',
    title: '信義區土地使用分區變更案',
    description: '土地使用分區變更規劃與審議文件編製。',
    imageUrl: '',
    client: '—',
    siteLocation: '台北市信義區',
    siteArea: '—',
    features: '分區變更',
    status: '執行中',
    isFeatured: false,
    sortOrder: 1,
  },
  {
    categoryKey: 'taipei',
    title: '內湖區細部計畫檢討案',
    description: '細部計畫通盤檢討與圖說編製。',
    imageUrl: '',
    client: '—',
    siteLocation: '台北市內湖區',
    siteArea: '—',
    features: '細部計畫檢討',
    status: '執行中',
    isFeatured: false,
    sortOrder: 2,
  },
  {
    categoryKey: 'taipei',
    title: '士林區○○段開發許可輔導案',
    description: '開發許可申請輔導與文件整合。',
    imageUrl: '',
    client: '—',
    siteLocation: '台北市士林區',
    siteArea: '—',
    features: '開發許可輔導',
    status: '規劃中',
    isFeatured: false,
    sortOrder: 3,
  },
  {
    categoryKey: 'taipei',
    title: '北投區○○段規劃研究案',
    description: '土地使用與開發潛力規劃研究。',
    imageUrl: '',
    client: '—',
    siteLocation: '台北市北投區',
    siteArea: '—',
    features: '規劃研究',
    status: '評估中',
    isFeatured: false,
    sortOrder: 4,
  },
];

async function main() {
  const categoryCount = await prisma.projectCategory.count();
  const projectCount = await prisma.project.count();

  if (categoryCount > 0 || projectCount > 0) {
    console.log('資料庫已有案例實績資料，略過 seed。');
    return;
  }

  const categoryIdByKey = new Map<string, string>();

  for (const { key, ...categoryData } of seedCategories) {
    const category = await prisma.projectCategory.create({
      data: categoryData,
    });
    categoryIdByKey.set(key, category.id);
  }

  for (const { categoryKey, ...projectData } of seedProjects) {
    const categoryId = categoryIdByKey.get(categoryKey);

    if (!categoryId) {
      throw new Error(`找不到分類 key: ${categoryKey}`);
    }

    await prisma.project.create({
      data: {
        ...projectData,
        category: { connect: { id: categoryId } },
      },
    });
  }

  console.log(
    `已匯入 ${seedCategories.length} 個分類、${seedProjects.length} 筆專案。`,
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
