import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{f as t,l as n,m as r}from"./iframe-NGJFvvU1.js";import{a as i,i as a,o}from"./play-utils-JrxDf38B.js";import{t as s}from"./tag-Bk-wKJOg.js";import{t as c}from"./card-B_hdgeci.js";var l,u,d,f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{n(),c(),s(),i(),{expect:l}=__STORYBOOK_MODULE_TEST__,u={title:`Components/Card`,component:`aui-card`,parameters:{docs:{description:{component:'\n**Anchor UI — Card 卡片 (`<aui-card>`)**\n\n展示一個項目（商品、文章、專案等）的名稱、簡介（預設裁切為兩行）與標籤群。\n`featured` 以琥珀色外框強調精選項目；需要文字標示時在 `badge` slot 放入徽章（不只依賴顏色傳達）。\n\n整張卡片可點擊有兩種做法：\n- **在 `heading` slot 放入 `<a href>`（建議）**：連結在 light DOM，伺服器輸出與搜尋引擎看得到，點擊範圍延伸到整張卡片。\n  卡片內其他互動元素加上 `position: relative; z-index: 1` 即可單獨點擊；卡片上的文字無法以滑鼠選取。\n- **設定 `href`**：整張卡片包在元件內部的 `<a>` 中；伺服器輸出看不到連結，卡片內不可再放互動元素。\n\n多張卡片請放進 `.card-grid` 容器（由 `@anchor-ui/core/styles.css` 提供），會依**容器寬度**自動調整欄數，不需 Media Query；\n最小欄寬與間距可用 `--aui-card-grid-min-column-width`（預設 270px）/ `--aui-card-grid-gap` 調整。\n\n`hot` / `hot-label` 已棄用（2.0.0 移除），改用 `featured` 加上 `<aui-tag slot="badge" variant="warning">HOT</aui-tag>`。\n\n放入 `icon` slot 時改為左右排版（左側圖示、右側內容），適合 KPI 卡片；純裝飾的圖示請加上 `aria-hidden="true"`。\n'}}},argTypes:{heading:{control:`text`,description:`卡片名稱（或使用 heading slot）`},description:{control:`text`,description:`簡介描述（或使用預設 slot）`},href:{control:`text`,description:`連結網址；設定後整張卡片成為連結`},featured:{control:`boolean`,description:`精選項目（琥珀色外框）`,table:{defaultValue:{summary:`false`}}},headingLevel:{control:`inline-radio`,options:[1,2,3,4,5,6],description:`卡片名稱的標題層級`,table:{defaultValue:{summary:`3`}}},lines:{control:{type:`number`,min:0,max:6},description:`簡介最多顯示的行數，0 表示不裁切`,table:{defaultValue:{summary:`2`}}}},args:{heading:`降噪耳機 Pro`,description:`主動降噪搭配通透模式，單次充電可連續播放 30 小時，支援多點連線與快速充電。`,href:`#product`,featured:!1,headingLevel:3,lines:2}},d={render:e=>r`
    <div style="max-width: 320px;">
      <aui-card
        heading=${e.heading}
        description=${e.description}
        href=${e.href||t}
        ?featured=${e.featured}
        .headingLevel=${e.headingLevel}
        .lines=${e.lines}
      >
        <aui-tag slot="tags" variant="brand">耳機</aui-tag>
        <aui-tag slot="tags">藍牙</aui-tag>
      </aui-card>
    </div>
  `},f=[{title:`在 Web Components 中處理表單`,desc:`以 ElementInternals 讓自訂元素參與表單送出、驗證與重設，並在不支援的環境退回隱藏欄位。`,tags:[[`brand`,`前端`],[`neutral`,`表單`]],badge:`精選`},{title:`設計 token 的命名`,desc:`從色彩、間距到動態，整理一套可同時用於 SCSS 與 CSS 自訂屬性的命名規則。`,tags:[[`purple`,`設計系統`]],badge:``},{title:`無障礙的對話框`,desc:`原生 dialog 的焦點管理、ESC 關閉與背景鎖定，以及常見的螢幕閱讀器問題。`,tags:[[`success`,`a11y`]],badge:``},{title:`SSR 與自訂元素`,desc:`伺服器端輸出自訂元素時要注意的事：升級前的版面、light DOM 內容與 hydration 的順序。`,tags:[[`info`,`SSR`],[`neutral`,`效能`]],badge:`新`},{title:`容器查詢實戰`,desc:`以元件自身寬度切換版面，取代依視窗寬度的 Media Query。`,tags:[[`warning`,`CSS`]],badge:``},{title:`發布流程自動化`,desc:`以 Conventional Commits 與 release-please 產生版號與變更紀錄，並在 CI 驗證後發布。`,tags:[[`purple`,`CI`],[`neutral`,`發布`]],badge:``}],p=()=>r`
  <ul class="card-grid">
    ${f.map(e=>r`
        <li>
          <aui-card description=${e.desc} ?featured=${e.badge===`精選`}>
            <a slot="heading" href="#article">${e.title}</a>
            ${e.badge?r`<aui-tag slot="badge" variant="warning">${e.badge}</aui-tag>`:t}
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
      <aui-card heading="一般卡片" description="未設定 featured"></aui-card>
      <aui-card heading="精選卡片" description="featured：琥珀色外框" featured></aui-card>
      <aui-card
        heading="限時優惠"
        description="badge slot 放入徽章；設定 href 時徽章會納入連結名稱"
        featured
      >
        <aui-tag slot="badge" variant="warning">-30%</aui-tag>
      </aui-card>
      <aui-card heading="開源專案" description="徽章不一定搭配精選外框">
        <aui-tag slot="badge" variant="success">v2.0</aui-tag>
      </aui-card>
    </div>
  `},g={render:()=>r`
    <div class="card-grid" style="max-width: 640px;">
      <aui-card description="連結在 light DOM：伺服器輸出看得到，整張卡片可點擊">
        <a slot="heading" href="#project">專案：Anchor UI</a>
        <button slot="tags" type="button" style="position: relative; z-index: 1">加入收藏</button>
      </aui-card>
      <aui-card heading="設定 href" description="整張卡片包在元件內部的連結中" href="#href">
      </aui-card>
      <aui-card heading="靜態卡片" description="未設定連結：靜態容器，無懸停回饋"></aui-card>
    </div>
  `,play:async({canvasElement:e,step:t})=>{let[n]=e.querySelectorAll(`aui-card`),r=n.querySelector(`a`),i=n.querySelector(`button`),o=a(n,`[part="base"]`);await t(`卡片角落點到的是 slot 中的連結`,async()=>{let e=o.getBoundingClientRect();await l(document.elementFromPoint(e.right-4,e.bottom-4)).toBe(r)}),await t(`position: relative; z-index: 1 的按鈕疊在延伸範圍之上`,async()=>{let e=i.getBoundingClientRect(),t=document.elementFromPoint(e.x+e.width/2,e.y+e.height/2);await l(t).toBe(i)})}},_=r`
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
`,v={render:()=>r`
    <div class="card-grid" style="max-width: 720px;">
      <aui-card description="本月營收">
        ${_}
        <span slot="heading" style="font-size: 1.5rem;">NT$ 1.2M</span>
      </aui-card>
      <aui-card description="本週活躍使用者">
        ${_}
        <span slot="heading" style="font-size: 1.5rem;">8,420</span>
        <aui-tag slot="tags" variant="success">+12%</aui-tag>
      </aui-card>
      <aui-card description="平均回應時間">
        ${_}
        <span slot="heading" style="font-size: 1.5rem;">320 ms</span>
        <aui-tag slot="tags" variant="danger">+8%</aui-tag>
      </aui-card>
      <aui-card heading="錯誤率報表" description="查看各服務的錯誤率趨勢" href="#errors">
        ${_}
      </aui-card>
    </div>
  `},y={render:()=>r`
    <div style="max-width: 320px;">
      <aui-card href="#slots" lines="3">
        <span slot="heading">以 <code>heading</code> slot 自訂名稱</span>
        預設 slot 放入簡介內容，可包含 <strong>行內標記</strong>。超過 <code>lines</code>
        設定的行數時以省略號裁切，避免同一列的卡片高度差異過大。
        <aui-tag slot="tags" variant="info">slot</aui-tag>
        <aui-tag slot="tags" variant="success">tags</aui-tag>
      </aui-card>
    </div>
  `},b=[`Default`,`ResponsiveGrid`,`FeaturedAndBadge`,`Links`,`KpiCards`,`Slots`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: args => html\`
    <div style="max-width: 320px;">
      <aui-card
        heading=\${args.heading}
        description=\${args.description}
        href=\${args.href || nothing}
        ?featured=\${args.featured}
        .headingLevel=\${args.headingLevel}
        .lines=\${args.lines}
      >
        <aui-tag slot="tags" variant="brand">耳機</aui-tag>
        <aui-tag slot="tags">藍牙</aui-tag>
      </aui-card>
    </div>
  \`
}`,...d.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <div
      data-testid="resizable"
      style="resize: horizontal; overflow: auto; width: 900px; max-width: 100%; min-width: 180px; padding: 16px; border: 1px dashed var(--color-border);"
    >
      \${articleGrid()}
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
      <aui-card heading="一般卡片" description="未設定 featured"></aui-card>
      <aui-card heading="精選卡片" description="featured：琥珀色外框" featured></aui-card>
      <aui-card
        heading="限時優惠"
        description="badge slot 放入徽章；設定 href 時徽章會納入連結名稱"
        featured
      >
        <aui-tag slot="badge" variant="warning">-30%</aui-tag>
      </aui-card>
      <aui-card heading="開源專案" description="徽章不一定搭配精選外框">
        <aui-tag slot="badge" variant="success">v2.0</aui-tag>
      </aui-card>
    </div>
  \`
}`,...h.parameters?.docs?.source},description:{story:"精選外框與徽章：`featured` 只加外框，徽章以 `badge` slot 放入（可放任何文字或元件）",...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <div class="card-grid" style="max-width: 640px;">
      <aui-card description="連結在 light DOM：伺服器輸出看得到，整張卡片可點擊">
        <a slot="heading" href="#project">專案：Anchor UI</a>
        <button slot="tags" type="button" style="position: relative; z-index: 1">加入收藏</button>
      </aui-card>
      <aui-card heading="設定 href" description="整張卡片包在元件內部的連結中" href="#href">
      </aui-card>
      <aui-card heading="靜態卡片" description="未設定連結：靜態容器，無懸停回饋"></aui-card>
    </div>
  \`,
  play: async ({
    canvasElement,
    step
  }) => {
    const [stretched] = canvasElement.querySelectorAll('aui-card');
    const link = stretched.querySelector('a')!;
    const button = stretched.querySelector('button')!;
    const base = inShadow(stretched, '[part="base"]');
    await step('卡片角落點到的是 slot 中的連結', async () => {
      const box = base.getBoundingClientRect();
      await expect(document.elementFromPoint(box.right - 4, box.bottom - 4)).toBe(link);
    });
    await step('position: relative; z-index: 1 的按鈕疊在延伸範圍之上', async () => {
      const box = button.getBoundingClientRect();
      const hit = document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2);
      await expect(hit).toBe(button);
    });
  }
}`,...g.parameters?.docs?.source},description:{story:"兩種連結做法：heading slot 放入 `<a>`（建議，點擊範圍延伸到整張卡片）或設定 `href`。\n第一張卡片的「加入收藏」按鈕加上 `position: relative; z-index: 1`，可在卡片內單獨點擊。",...g.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
}`,...v.parameters?.docs?.source},description:{story:`KPI 卡片：icon slot 放圖示，heading slot 放數值，簡介放指標名稱。
作為連結時，連結名稱只取 heading：請讓 heading 也包含指標名稱（如最後一張卡片），單獨的數字無法說明連結目的`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
}`,...y.parameters?.docs?.source}}}})))()}x();export{d as Default,h as FeaturedAndBadge,v as KpiCards,g as Links,m as ResponsiveGrid,y as Slots,b as __namedExportsOrder,u as default};