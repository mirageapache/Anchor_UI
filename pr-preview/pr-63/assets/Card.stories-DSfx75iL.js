import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{f as t,l as n,m as r}from"./iframe-BbL_gwKP.js";import{a as i,i as a,o}from"./play-utils-JrxDf38B.js";import{t as s}from"./tag-CXDyOmPg.js";import{t as c}from"./card-B2B7r0N3.js";var l,u,d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{n(),c(),s(),i(),{expect:l}=__STORYBOOK_MODULE_TEST__,u={title:`Components/Card`,component:`aui-card`,parameters:{docs:{description:{component:'\n**Anchor UI — Card 工具卡片 (`<aui-card>`)**\n\n用於首頁或分類導覽的工具卡片，展示名稱、簡介（預設裁切為兩行）與標籤群。\n設定 `href` 時整張卡片是一個連結，具備 Hover 微浮凸與外框高亮；`hot` 以琥珀色外框與文字徽標標示推薦項目。\n\n多張卡片請放進 `.card-grid` 容器（由 `@anchor-ui/core/styles.css` 提供），會依**容器寬度**自動調整欄數，不需 Media Query。\n\n放入 `icon` slot 時改為左右排版（左側圖示、右側內容），適合 KPI 卡片；純裝飾的圖示請加上 `aria-hidden="true"`。\n'}}},argTypes:{heading:{control:`text`,description:`卡片名稱（或使用 heading slot）`},description:{control:`text`,description:`簡介描述（或使用預設 slot）`},href:{control:`text`,description:`連結網址；設定後整張卡片成為連結`},hot:{control:`boolean`,description:`HOT 推薦項目（琥珀色外框與徽標）`,table:{defaultValue:{summary:`false`}}},hotLabel:{control:`text`,description:`HOT 徽標文字`,table:{defaultValue:{summary:`HOT`}}},headingLevel:{control:`inline-radio`,options:[1,2,3,4,5,6],description:`卡片名稱的標題層級`,table:{defaultValue:{summary:`3`}}},lines:{control:{type:`number`,min:0,max:6},description:`簡介最多顯示的行數，0 表示不裁切`,table:{defaultValue:{summary:`2`}}}},args:{heading:`JSON Formatter`,description:`Format, validate and minify JSON documents with syntax highlighting, tree view and error location hints.`,href:`#json`,hot:!1,hotLabel:`HOT`,headingLevel:3,lines:2}},d={render:e=>r`
    <div style="max-width: 320px;">
      <aui-card
        heading=${e.heading}
        description=${e.description}
        href=${e.href||t}
        ?hot=${e.hot}
        hot-label=${e.hotLabel}
        .headingLevel=${e.headingLevel}
        .lines=${e.lines}
      >
        <aui-tag slot="tags" variant="brand">json</aui-tag>
        <aui-tag slot="tags">format</aui-tag>
      </aui-card>
    </div>
  `},f=[{name:`JSON Formatter`,desc:`Format, validate and minify JSON documents with syntax highlighting and error location hints.`,tags:[[`brand`,`json`],[`neutral`,`format`]],hot:!0},{name:`UUID Generator`,desc:`Generate v4 / v7 UUIDs in bulk.`,tags:[[`purple`,`uuid`]],hot:!1},{name:`Base64`,desc:`Encode and decode Base64 text and files.`,tags:[[`success`,`encode`]],hot:!1},{name:`JWT Decoder`,desc:`Inspect the header, payload and signature of a JSON Web Token without sending it anywhere.`,tags:[[`info`,`jwt`],[`neutral`,`security`]],hot:!0},{name:`Regex Tester`,desc:`Test regular expressions with live match highlighting.`,tags:[[`warning`,`regex`]],hot:!1},{name:`Hash Calculator`,desc:`MD5, SHA-1, SHA-256 and SHA-512 digests computed locally with WebAssembly.`,tags:[[`purple`,`wasm`],[`neutral`,`hash`]],hot:!1}],p=()=>r`
  <ul class="card-grid">
    ${f.map(e=>r`
        <li>
          <aui-card heading=${e.name} description=${e.desc} href="#tool" ?hot=${e.hot}>
            ${e.tags.map(([e,t])=>r`<aui-tag slot="tags" .variant=${e}>${t}</aui-tag>`)}
          </aui-card>
        </li>
      `)}
  </ul>
`,m={render:()=>r`
    <div
      data-testid="resizable"
      style="resize: horizontal; overflow: auto; width: 900px; max-width: 100%; min-width: 180px; padding: 16px; border: 1px dashed var(--color-border);"
    >
      ${p()}
    </div>
  `,play:async({canvasElement:e,step:t})=>{let n=o(e,`[data-testid="resizable"]`),r=o(n,`.card-grid`),i=()=>getComputedStyle(r).gridTemplateColumns.split(` `).length;await t(`寬容器排成多欄`,async()=>{n.style.width=`900px`,await l(i()).toBeGreaterThanOrEqual(2)}),await t(`縮窄後自動減少欄數，且無橫向溢位`,async()=>{n.style.width=`360px`,await l(i()).toBe(1),await l(r.scrollWidth).toBeLessThanOrEqual(r.clientWidth)}),await t(`簡介裁切為兩行`,async()=>{let e=a(o(r,`aui-card`),`[part="description"]`),t=parseFloat(getComputedStyle(e).lineHeight);await l(Math.round(e.clientHeight/t)).toBe(2)}),n.style.width=`900px`}},h={render:()=>r`
    <div class="card-grid" style="max-width: 640px;">
      <aui-card heading="Link card" description="設定 href：整張卡片可點擊" href="#link"></aui-card>
      <aui-card
        heading="HOT link card"
        description="hot：琥珀色外框與徽標"
        href="#hot"
        hot
      ></aui-card>
      <aui-card heading="Static card" description="未設定 href：靜態容器，無懸停回饋"></aui-card>
      <aui-card
        heading="自訂徽標文字"
        description="hot-label 可改為在地化文字"
        hot
        hot-label="熱門"
      ></aui-card>
    </div>
  `},g=r`
  <svg
    slot="icon"
    aria-hidden="true"
    width="32"
    height="32"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
  >
    <path d="M3 17l6-6 4 4 8-8" />
  </svg>
`,_={render:()=>r`
    <div class="card-grid" style="max-width: 720px;">
      <aui-card description="本月營收">
        ${g}
        <span slot="heading" style="font-size: 1.5rem;">NT$ 1.2M</span>
      </aui-card>
      <aui-card description="本週活躍使用者">
        ${g}
        <span slot="heading" style="font-size: 1.5rem;">8,420</span>
        <aui-tag slot="tags" variant="success">+12%</aui-tag>
      </aui-card>
      <aui-card description="平均回應時間">
        ${g}
        <span slot="heading" style="font-size: 1.5rem;">320 ms</span>
        <aui-tag slot="tags" variant="danger">+8%</aui-tag>
      </aui-card>
      <aui-card heading="錯誤率報表" description="查看各服務的錯誤率趨勢" href="#errors">
        ${g}
      </aui-card>
    </div>
  `},v={render:()=>r`
    <div style="max-width: 320px;">
      <aui-card href="#slots" lines="3">
        <span slot="heading">以 <code>heading</code> slot 自訂名稱</span>
        預設 slot 放入簡介內容，可包含 <strong>行內標記</strong>。超過 <code>lines</code>
        設定的行數時以省略號裁切，避免同一列的卡片高度差異過大。
        <aui-tag slot="tags" variant="info">slot</aui-tag>
        <aui-tag slot="tags" variant="success">tags</aui-tag>
      </aui-card>
    </div>
  `},y=[`Default`,`ResponsiveGrid`,`HotAndStatic`,`KpiCards`,`Slots`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: args => html\`
    <div style="max-width: 320px;">
      <aui-card
        heading=\${args.heading}
        description=\${args.description}
        href=\${args.href || nothing}
        ?hot=\${args.hot}
        hot-label=\${args.hotLabel}
        .headingLevel=\${args.headingLevel}
        .lines=\${args.lines}
      >
        <aui-tag slot="tags" variant="brand">json</aui-tag>
        <aui-tag slot="tags">format</aui-tag>
      </aui-card>
    </div>
  \`
}`,...d.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <div
      data-testid="resizable"
      style="resize: horizontal; overflow: auto; width: 900px; max-width: 100%; min-width: 180px; padding: 16px; border: 1px dashed var(--color-border);"
    >
      \${toolGrid()}
    </div>
  \`,
  play: async ({
    canvasElement,
    step
  }) => {
    const container = query(canvasElement, '[data-testid="resizable"]');
    const grid = query(container, '.card-grid');
    const columns = () => getComputedStyle(grid).gridTemplateColumns.split(' ').length;
    await step('寬容器排成多欄', async () => {
      container.style.width = '900px';
      await expect(columns()).toBeGreaterThanOrEqual(2);
    });
    await step('縮窄後自動減少欄數，且無橫向溢位', async () => {
      container.style.width = '360px';
      await expect(columns()).toBe(1);
      await expect(grid.scrollWidth).toBeLessThanOrEqual(grid.clientWidth);
    });
    await step('簡介裁切為兩行', async () => {
      const description = inShadow(query(grid, 'aui-card'), '[part="description"]');
      const lineHeight = parseFloat(getComputedStyle(description).lineHeight);
      await expect(Math.round(description.clientHeight / lineHeight)).toBe(2);
    });
    container.style.width = '900px';
  }
}`,...m.parameters?.docs?.source},description:{story:`內在響應式格線：欄數依容器寬度決定。拖曳右下角調整容器寬度觀察欄數變化。`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <div class="card-grid" style="max-width: 640px;">
      <aui-card heading="Link card" description="設定 href：整張卡片可點擊" href="#link"></aui-card>
      <aui-card
        heading="HOT link card"
        description="hot：琥珀色外框與徽標"
        href="#hot"
        hot
      ></aui-card>
      <aui-card heading="Static card" description="未設定 href：靜態容器，無懸停回饋"></aui-card>
      <aui-card
        heading="自訂徽標文字"
        description="hot-label 可改為在地化文字"
        hot
        hot-label="熱門"
      ></aui-card>
    </div>
  \`
}`,...h.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <div class="card-grid" style="max-width: 720px;">
      <aui-card description="本月營收">
        \${trendIcon}
        <span slot="heading" style="font-size: 1.5rem;">NT$ 1.2M</span>
      </aui-card>
      <aui-card description="本週活躍使用者">
        \${trendIcon}
        <span slot="heading" style="font-size: 1.5rem;">8,420</span>
        <aui-tag slot="tags" variant="success">+12%</aui-tag>
      </aui-card>
      <aui-card description="平均回應時間">
        \${trendIcon}
        <span slot="heading" style="font-size: 1.5rem;">320 ms</span>
        <aui-tag slot="tags" variant="danger">+8%</aui-tag>
      </aui-card>
      <aui-card heading="錯誤率報表" description="查看各服務的錯誤率趨勢" href="#errors">
        \${trendIcon}
      </aui-card>
    </div>
  \`
}`,..._.parameters?.docs?.source},description:{story:`KPI 卡片：icon slot 放圖示，heading slot 放數值，簡介放指標名稱。
作為連結時，連結名稱只取 heading：請讓 heading 也包含指標名稱（如最後一張卡片），單獨的數字無法說明連結目的`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <div style="max-width: 320px;">
      <aui-card href="#slots" lines="3">
        <span slot="heading">以 <code>heading</code> slot 自訂名稱</span>
        預設 slot 放入簡介內容，可包含 <strong>行內標記</strong>。超過 <code>lines</code>
        設定的行數時以省略號裁切，避免同一列的卡片高度差異過大。
        <aui-tag slot="tags" variant="info">slot</aui-tag>
        <aui-tag slot="tags" variant="success">tags</aui-tag>
      </aui-card>
    </div>
  \`
}`,...v.parameters?.docs?.source}}}})))()}b();export{d as Default,h as HotAndStatic,_ as KpiCards,m as ResponsiveGrid,v as Slots,y as __namedExportsOrder,u as default};