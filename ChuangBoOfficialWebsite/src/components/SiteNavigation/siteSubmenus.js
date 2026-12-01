import { productListPath, zhiwenProduct } from '../../pages/ProductDetailPage.jsx'

export const siteSubmenus = {
  [productListPath]: {
    title: '产品与服务',
    description: '围绕政务与行业业务流程打造的自研产品',
    items: [
      { title: '睿文智见', description: '公文智能校对、辅助拟稿与排版', href: zhiwenProduct.path },
      { title: '睿巡睿见', description: '巡视巡察业务的智能辅助平台', href: zhiwenProduct.path },
      { title: '睿谈睿纪', description: '走读式谈话管理与录音转写', href: zhiwenProduct.path },
      { title: '睿析智见', description: '了解产品资料与演示安排', href: zhiwenProduct.path },
    ],
  },
  '/solutions': {
    title: '解决方案',
    description: '结合业务需求与现有环境，提供规划、实施和运维支持',
    items: [
      { title: '政务数字化解决方案', description: '覆盖公文处理、协同办公与信创适配' },
      { title: '巡视巡察解决方案', description: '覆盖巡前准备、巡中辅助与巡后整理' },
      { title: '纪检监察解决方案', description: '支持谈话管理、材料处理和配套建设' },
    ],
  },
}
