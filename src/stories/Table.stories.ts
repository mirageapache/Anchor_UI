import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

/**
 * 表格樣式不是元件：`styles.css` 提供 `.aui-table`（加在原生 `<table>` 上）與捲動容器 `.aui-table-scroll`。
 * 語意與無障礙由原生的 `<thead>`、`<th scope>`、`<caption>` 提供。
 */
const meta: Meta = {
  title: 'Styles/Table',
  tags: ['!autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          '`styles.css` 的表格樣式：`.aui-table`，修飾類別 `--striped`、`--hover`、`--compact`、`--nowrap`，數值欄 `.aui-table__numeric`，捲動容器 `.aui-table-scroll`。',
      },
    },
  },
};

export default meta;
type Story = StoryObj;

const ORDERS = [
  ['ORD-1001', '王小明', '已出貨', '2026-12-01', '1,250'],
  ['ORD-1002', 'Chen Mei-ling', '處理中', '2026-12-03', '18,400'],
  ['ORD-1003', '林志豪', '已取消', '2026-12-04', '320'],
  ['ORD-1004', 'Alex Rivera', '已出貨', '2026-12-08', '7,905'],
  ['ORD-1005', '張雅婷', '處理中', '2026-12-11', '46,120'],
];

const table = (modifiers: string, captionId: string, orders = ORDERS) => html`
  <table class="aui-table ${modifiers}">
    <caption id=${captionId}>
      本月訂單
    </caption>
    <thead>
      <tr>
        <th scope="col">編號</th>
        <th scope="col">客戶</th>
        <th scope="col">狀態</th>
        <th scope="col">日期</th>
        <th scope="col" class="aui-table__numeric">金額</th>
      </tr>
    </thead>
    <tbody>
      ${orders.map(
        ([id, customer, status, date, amount]) => html`
          <tr>
            <th scope="row">${id}</th>
            <td>${customer}</td>
            <td>${status}</td>
            <td>${date}</td>
            <td class="aui-table__numeric">${amount}</td>
          </tr>
        `,
      )}
    </tbody>
  </table>
`;

/** 基本用法：放在捲動容器裡，容器提供外框與圓角 */
export const Default: Story = {
  render: () => html`
    <div class="aui-table-scroll" tabindex="0" role="region" aria-labelledby="orders-default">
      ${table('aui-table--hover', 'orders-default')}
    </div>
  `,
};

/** 隔列底色與緊湊的列高 */
export const StripedCompact: Story = {
  render: () => html`
    <div class="aui-table-scroll" tabindex="0" role="region" aria-labelledby="orders-compact">
      ${table('aui-table--striped aui-table--compact', 'orders-compact')}
    </div>
  `,
};

/** 不放在捲動容器裡：沒有外框，寬度填滿容器 */
export const Plain: Story = {
  render: () => table('', 'orders-plain'),
};

/**
 * 窄容器與大量資料：`--nowrap` 讓欄位維持單行並水平捲動；
 * `--aui-table-max-height` 限制高度，欄標題固定在頂端。
 */
export const Scrolling: Story = {
  render: () => html`
    <div
      class="aui-table-scroll"
      tabindex="0"
      role="region"
      aria-labelledby="orders-scroll"
      style="max-width: 360px; --aui-table-max-height: 240px"
    >
      ${table('aui-table--nowrap', 'orders-scroll', [...ORDERS, ...ORDERS, ...ORDERS])}
    </div>
  `,
};
