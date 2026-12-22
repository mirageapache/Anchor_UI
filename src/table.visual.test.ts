import { html } from '@open-wc/testing';
import { describeVisual } from './test-utils/visual.js';

// styles.css 的表格樣式（.aui-table、.aui-table-scroll）；由 pnpm build:styles 產生 dist/styles.css
before(
  () =>
    new Promise<void>((resolve, reject) => {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = '/dist/styles.css';
      link.onload = () => resolve();
      link.onerror = () => reject(new Error('無法載入 /dist/styles.css（pnpm build:styles）'));
      document.head.append(link);
    }),
);

const ORDERS = [
  ['ORD-1001', '王小明', '已出貨', '1,250'],
  ['ORD-1002', 'Chen Mei-ling', '處理中', '18,400'],
  ['ORD-1003', '林志豪', '已取消', '320'],
  ['ORD-1004', 'Alex Rivera', '已出貨', '7,905'],
];

const table = (modifiers = '', orders = ORDERS) => html`
  <table class="aui-table ${modifiers}">
    <thead>
      <tr>
        <th scope="col">編號</th>
        <th scope="col">客戶</th>
        <th scope="col">狀態</th>
        <th scope="col" class="aui-table__numeric">金額</th>
      </tr>
    </thead>
    <tbody>
      ${orders.map(
        ([id, customer, status, amount]) => html`
          <tr>
            <th scope="row">${id}</th>
            <td>${customer}</td>
            <td>${status}</td>
            <td class="aui-table__numeric">${amount}</td>
          </tr>
        `,
      )}
    </tbody>
  </table>
`;

describeVisual('.aui-table visual regression', [
  {
    name: 'table-default',
    render: () => html`
      <div class="visual-frame" style="display: block; width: 520px;">
        <div class="aui-table-scroll">${table('aui-table--striped')}</div>
      </div>
    `,
  },
  {
    name: 'table-compact-plain',
    render: () => html`
      <div class="visual-frame" style="display: block; width: 520px;">
        ${table('aui-table--compact')}
      </div>
    `,
  },
  {
    name: 'table-scroll-sticky-header',
    render: () => html`
      <div class="visual-frame" style="display: block; width: 300px;">
        <div class="aui-table-scroll" style="--aui-table-max-height: 150px">
          ${table('aui-table--nowrap', [...ORDERS, ...ORDERS])}
        </div>
      </div>
    `,
    setup: (frame) => {
      const region = frame.querySelector('.aui-table-scroll')!;
      region.scrollTop = 60;
      region.scrollLeft = 40;
    },
  },
]);
