import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{l as t,m as n}from"./iframe-BVvImPCW.js";var r,i,a,o,s,c,l,u;function d(){return(d=e((()=>{t(),r={title:`Styles/Table`,tags:[`!autodocs`],parameters:{docs:{description:{component:"`styles.css` 的表格樣式：`.aui-table`，修飾類別 `--striped`、`--hover`、`--compact`、`--nowrap`，數值欄 `.aui-table__numeric`，捲動容器 `.aui-table-scroll`。"}}}},i=[[`ORD-1001`,`王小明`,`已出貨`,`2026-12-01`,`1,250`],[`ORD-1002`,`Chen Mei-ling`,`處理中`,`2026-12-03`,`18,400`],[`ORD-1003`,`林志豪`,`已取消`,`2026-12-04`,`320`],[`ORD-1004`,`Alex Rivera`,`已出貨`,`2026-12-08`,`7,905`],[`ORD-1005`,`張雅婷`,`處理中`,`2026-12-11`,`46,120`]],a=(e,t,r=i)=>n`
  <table class="aui-table ${e}">
    <caption id=${t}>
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
      ${r.map(([e,t,r,i,a])=>n`
          <tr>
            <th scope="row">${e}</th>
            <td>${t}</td>
            <td>${r}</td>
            <td>${i}</td>
            <td class="aui-table__numeric">${a}</td>
          </tr>
        `)}
    </tbody>
  </table>
`,o={render:()=>n`
    <div class="aui-table-scroll" tabindex="0" role="region" aria-labelledby="orders-default">
      ${a(`aui-table--hover`,`orders-default`)}
    </div>
  `},s={render:()=>n`
    <div class="aui-table-scroll" tabindex="0" role="region" aria-labelledby="orders-compact">
      ${a(`aui-table--striped aui-table--compact`,`orders-compact`)}
    </div>
  `},c={render:()=>a(``,`orders-plain`)},l={render:()=>n`
    <div
      class="aui-table-scroll"
      tabindex="0"
      role="region"
      aria-labelledby="orders-scroll"
      style="max-width: 360px; --aui-table-max-height: 240px"
    >
      ${a(`aui-table--nowrap`,`orders-scroll`,[...i,...i,...i])}
    </div>
  `},u=[`Default`,`StripedCompact`,`Plain`,`Scrolling`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <div class="aui-table-scroll" tabindex="0" role="region" aria-labelledby="orders-default">
      \${table('aui-table--hover', 'orders-default')}
    </div>
  \`
}`,...o.parameters?.docs?.source},description:{story:`基本用法：放在捲動容器裡，容器提供外框與圓角`,...o.parameters?.docs?.description}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <div class="aui-table-scroll" tabindex="0" role="region" aria-labelledby="orders-compact">
      \${table('aui-table--striped aui-table--compact', 'orders-compact')}
    </div>
  \`
}`,...s.parameters?.docs?.source},description:{story:`隔列底色與緊湊的列高`,...s.parameters?.docs?.description}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => table('', 'orders-plain')
}`,...c.parameters?.docs?.source},description:{story:`不放在捲動容器裡：沒有外框，寬度填滿容器`,...c.parameters?.docs?.description}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <div
      class="aui-table-scroll"
      tabindex="0"
      role="region"
      aria-labelledby="orders-scroll"
      style="max-width: 360px; --aui-table-max-height: 240px"
    >
      \${table('aui-table--nowrap', 'orders-scroll', [...ORDERS, ...ORDERS, ...ORDERS])}
    </div>
  \`
}`,...l.parameters?.docs?.source},description:{story:"窄容器與大量資料：`--nowrap` 讓欄位維持單行並水平捲動；\n`--aui-table-max-height` 限制高度，欄標題固定在頂端。",...l.parameters?.docs?.description}}}})))()}d();export{o as Default,c as Plain,l as Scrolling,s as StripedCompact,u as __namedExportsOrder,r as default};