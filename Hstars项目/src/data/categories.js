/**
 * 作品分类的展示元数据。
 *
 * - id 必须与 works.js 中每条作品的 subCategory 一一对应。
 * - aspectRatio 用于缺图占位块，填写该类别作品封面的推荐宽高比。
 * - 若新增末级分类，请同时在这里和 works.js 中补充。
 */
export const workTaxonomy = {
  graphic: {
    label: '平面设计',
    description:
      '涵盖电商视觉与线下展品，以清晰的层级和一致的视觉语言传达品牌信息。',
    subCategories: [
      {
        id: 'ecommerce-main',
        label: '主图',
        group: '电商部分',
        aspectRatio: '1 / 1',
      },
      {
        id: 'ecommerce-detail',
        label: '详情页',
        group: '电商部分',
        aspectRatio: '3 / 4',
      },
      {
        id: 'ecommerce-retouch',
        label: '产品精修',
        group: '电商部分',
        aspectRatio: '1 / 1',
      },
      {
        id: 'ecommerce-banner',
        label: 'Banner 图',
        group: '电商部分',
        aspectRatio: '4 / 1',
      },
      {
        id: 'offline-poster',
        label: '海报',
        group: '线下展品',
        aspectRatio: '2 / 3',
      },
      {
        id: 'offline-rollup',
        label: '易拉宝',
        group: '线下展品',
        aspectRatio: '1 / 3',
      },
      {
        id: 'offline-trifold',
        label: '三折页',
        group: '线下展品',
        aspectRatio: '3 / 2',
      },
      {
        id: 'offline-dm',
        label: 'DM 商单',
        group: '线下展品',
        aspectRatio: '3 / 4',
      },
      {
        id: 'offline-packaging',
        label: '包装',
        group: '线下展品',
        aspectRatio: '4 / 3',
      },
    ],
  },
  '3d': {
    label: '三维设计',
    description:
      '涵盖产品建模、产品渲染与场景渲染，以结构、材质和光影呈现产品价值。',
    subCategories: [
      {
        id: '3d-product-model',
        label: '产品建模',
        group: '三维设计',
        aspectRatio: '16 / 9',
      },
      {
        id: '3d-product-render',
        label: '产品渲染',
        group: '三维设计',
        aspectRatio: '1 / 1',
      },
      {
        id: '3d-scene-render',
        label: '场景渲染',
        group: '三维设计',
        aspectRatio: '16 / 9',
      },
    ],
  },
}
