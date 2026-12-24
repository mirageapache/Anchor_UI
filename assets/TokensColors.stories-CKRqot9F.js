import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{l as t,m as n}from"./iframe-BVvImPCW.js";var r,i,a,o,s,c,l;function u(){return(u=e((()=>{t(),r={title:`Design Tokens/Colors`,tags:[`!autodocs`],parameters:{docs:{description:{component:`Anchor UI 色彩字典展示。支援執行期切換深淺雙主題 (Light / Dark)，自動適配 WCAG AA/AAA 高對比要求。`}}}},i=[{name:`Brand 50`,variable:`--color-brand-50`},{name:`Brand 100`,variable:`--color-brand-100`},{name:`Brand 500`,variable:`--color-brand-500`},{name:`Brand 600 (Core)`,variable:`--color-brand-600`},{name:`Brand 700`,variable:`--color-brand-700`},{name:`Brand 800`,variable:`--color-brand-800`}],a=[{name:`Success (Emerald)`,variable:`--color-success`,textVar:`--color-success-text`,dimVar:`--color-success-dim`,borderVar:`--color-success-border`},{name:`Warning (Amber / Accent)`,variable:`--color-warning`,textVar:`--color-warning-text`,dimVar:`--color-warning-dim`,borderVar:`--color-warning-border`},{name:`Danger (Red)`,variable:`--color-danger`,textVar:`--color-danger-text`,dimVar:`--color-danger-dim`,borderVar:`--color-danger-border`},{name:`Info (Sky Blue)`,variable:`--color-info`,textVar:`--color-info-text`,dimVar:`--color-info-dim`,borderVar:`--color-info-border`},{name:`Purple (Violet)`,variable:`--color-purple`,textVar:`--color-purple-text`,dimVar:`--color-purple-dim`,borderVar:`--color-purple-border`},{name:`Neutral (Slate)`,variable:`--color-neutral`,textVar:`--color-neutral-text`,dimVar:`--color-neutral-dim`,borderVar:`--color-neutral-border`}],o=[{name:`Base`,variable:`--color-base`},{name:`Background (Page)`,variable:`--color-bg`},{name:`Surface (Sidebar/Track)`,variable:`--color-surface`},{name:`Surface Plus (Card)`,variable:`--color-surface-plus`},{name:`Border`,variable:`--color-border`},{name:`Ghost Border`,variable:`--color-ghost-border`},{name:`Control Border`,variable:`--color-control-border`}],s=[{name:`Link`,variable:`--color-link`},{name:`Link Hover`,variable:`--color-link-hover`}],c={render:()=>n`
    <div
      style="font-family: var(--font-ui); color: var(--color-text-primary); max-width: 1000px; padding: var(--space-lg);"
    >
      <header
        style="margin-bottom: var(--space-xl); border-bottom: 1px solid var(--color-border); padding-bottom: var(--space-md);"
      >
        <span class="section-label">Anchor UI Design Tokens</span>
        <h1
          style="font-size: var(--text-3xl); margin-top: var(--space-xs); font-weight: var(--weight-bold);"
        >
          Theme & Semantic Colors
        </h1>
        <p
          style="color: var(--color-text-secondary); font-size: var(--text-sm); margin-top: var(--space-xs);"
        >
          切換頂部工具列 Theme (Light / Dark) 可即時預覽雙主題即時切換反饋。
        </p>
      </header>

      <!-- 品牌色系 -->
      <section style="margin-bottom: var(--space-xl);">
        <h2
          style="font-size: var(--text-xl); margin-bottom: var(--space-md); font-weight: var(--weight-semibold);"
        >
          Brand Primary (海軍藍核心)
        </h2>
        <div
          style="display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: var(--space-md);"
        >
          ${i.map(e=>n`
              <div
                style="border: 1px solid var(--color-border); border-radius: var(--radius-md); overflow: hidden; background: var(--color-surface);"
              >
                <div style="height: 64px; background: var(${e.variable});"></div>
                <div style="padding: var(--space-sm); font-size: var(--text-xs);">
                  <div style="font-weight: var(--weight-medium);">${e.name}</div>
                  <div
                    style="font-family: var(--font-mono); color: var(--color-text-muted); font-size: var(--text-2xs); margin-top: 2px;"
                  >
                    ${e.variable}
                  </div>
                </div>
              </div>
            `)}
        </div>
      </section>

      <!-- 表面與背景層級 -->
      <section style="margin-bottom: var(--space-xl);">
        <h2
          style="font-size: var(--text-xl); margin-bottom: var(--space-md); font-weight: var(--weight-semibold);"
        >
          Surface & Background (表面層級)
        </h2>
        <div
          style="display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: var(--space-md);"
        >
          ${o.map(e=>n`
              <div
                style="border: 1px solid var(--color-border); border-radius: var(--radius-md); overflow: hidden; background: var(--color-surface);"
              >
                <div
                  style="height: 64px; background: var(${e.variable}); border-bottom: 1px solid var(--color-border);"
                ></div>
                <div style="padding: var(--space-sm); font-size: var(--text-xs);">
                  <div style="font-weight: var(--weight-medium);">${e.name}</div>
                  <div
                    style="font-family: var(--font-mono); color: var(--color-text-muted); font-size: var(--text-2xs); margin-top: 2px;"
                  >
                    ${e.variable}
                  </div>
                </div>
              </div>
            `)}
        </div>
      </section>

      <!-- 6 大語意色與衍生 Dim / Border / Text -->
      <section style="margin-bottom: var(--space-xl);">
        <h2
          style="font-size: var(--text-xl); margin-bottom: var(--space-md); font-weight: var(--weight-semibold);"
        >
          Semantic Status & Actions (6 大語意狀態色)
        </h2>
        <div
          style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: var(--space-md);"
        >
          ${a.map(e=>n`
              <div
                style="border: 1px solid var(--color-border); border-radius: var(--radius-lg); padding: var(--space-md); background: var(--color-surface-plus);"
              >
                <div
                  style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-sm);"
                >
                  <span style="font-weight: var(--weight-semibold); font-size: var(--text-sm);"
                    >${e.name}</span
                  >
                  <span
                    style="font-family: var(--font-mono); font-size: var(--text-2xs); color: var(--color-text-muted);"
                    >${e.variable}</span
                  >
                </div>
                <div style="display: flex; gap: var(--space-sm); margin-bottom: var(--space-sm);">
                  <div
                    style="flex: 1; height: 36px; border-radius: var(--radius-sm); background: var(${e.variable});"
                    title="Main"
                  ></div>
                  ${e.dimVar?n`
                          <div
                            style="flex: 1; height: 36px; border-radius: var(--radius-sm); background: var(${e.dimVar}); border: 1px solid var(${e.borderVar}); display: flex; align-items: center; justify-content: center; font-family: var(--font-mono); font-size: var(--text-2xs); color: var(${e.textVar});"
                            title="Dim + Border + Text"
                          >
                            Dim/Tag
                          </div>
                        `:``}
                </div>
              </div>
            `)}
        </div>
      </section>

      <!-- 連結文字 -->
      <section style="margin-bottom: var(--space-xl);">
        <h2
          style="font-size: var(--text-xl); margin-bottom: var(--space-md); font-weight: var(--weight-semibold);"
        >
          Link (連結文字)
        </h2>
        <div
          style="display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: var(--space-md); margin-bottom: var(--space-md);"
        >
          ${s.map(e=>n`
              <div
                style="border: 1px solid var(--color-border); border-radius: var(--radius-md); overflow: hidden; background: var(--color-surface);"
              >
                <div style="height: 64px; background: var(${e.variable});"></div>
                <div style="padding: var(--space-sm); font-size: var(--text-xs);">
                  <div style="font-weight: var(--weight-medium);">${e.name}</div>
                  <div
                    style="font-family: var(--font-mono); color: var(--color-text-muted); font-size: var(--text-2xs); margin-top: 2px;"
                  >
                    ${e.variable}
                  </div>
                </div>
              </div>
            `)}
        </div>
        <p
          style="color: var(--color-text-secondary); font-size: var(--text-sm); line-height: var(--leading-relaxed, 1.625);"
        >
          內文段落中的連結須加底線（WCAG 1.4.1）：
          <a
            href="#link-sample"
            style="color: var(--color-link); text-decoration: underline; text-underline-offset: 2px;"
            >一般狀態的連結</a
          >，滑鼠移上時為
          <span
            style="color: var(--color-link-hover); text-decoration: underline; text-underline-offset: 2px;"
            >hover 狀態的連結</span
          >。不要用 <code>--color-accent-text</code>，它和內文灰字的亮度幾乎相同。
        </p>
      </section>
    </div>
  `},l=[`Palette`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <div
      style="font-family: var(--font-ui); color: var(--color-text-primary); max-width: 1000px; padding: var(--space-lg);"
    >
      <header
        style="margin-bottom: var(--space-xl); border-bottom: 1px solid var(--color-border); padding-bottom: var(--space-md);"
      >
        <span class="section-label">Anchor UI Design Tokens</span>
        <h1
          style="font-size: var(--text-3xl); margin-top: var(--space-xs); font-weight: var(--weight-bold);"
        >
          Theme & Semantic Colors
        </h1>
        <p
          style="color: var(--color-text-secondary); font-size: var(--text-sm); margin-top: var(--space-xs);"
        >
          切換頂部工具列 Theme (Light / Dark) 可即時預覽雙主題即時切換反饋。
        </p>
      </header>

      <!-- 品牌色系 -->
      <section style="margin-bottom: var(--space-xl);">
        <h2
          style="font-size: var(--text-xl); margin-bottom: var(--space-md); font-weight: var(--weight-semibold);"
        >
          Brand Primary (海軍藍核心)
        </h2>
        <div
          style="display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: var(--space-md);"
        >
          \${brandSwatches.map(s => html\`
              <div
                style="border: 1px solid var(--color-border); border-radius: var(--radius-md); overflow: hidden; background: var(--color-surface);"
              >
                <div style="height: 64px; background: var(\${s.variable});"></div>
                <div style="padding: var(--space-sm); font-size: var(--text-xs);">
                  <div style="font-weight: var(--weight-medium);">\${s.name}</div>
                  <div
                    style="font-family: var(--font-mono); color: var(--color-text-muted); font-size: var(--text-2xs); margin-top: 2px;"
                  >
                    \${s.variable}
                  </div>
                </div>
              </div>
            \`)}
        </div>
      </section>

      <!-- 表面與背景層級 -->
      <section style="margin-bottom: var(--space-xl);">
        <h2
          style="font-size: var(--text-xl); margin-bottom: var(--space-md); font-weight: var(--weight-semibold);"
        >
          Surface & Background (表面層級)
        </h2>
        <div
          style="display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: var(--space-md);"
        >
          \${surfaceSwatches.map(s => html\`
              <div
                style="border: 1px solid var(--color-border); border-radius: var(--radius-md); overflow: hidden; background: var(--color-surface);"
              >
                <div
                  style="height: 64px; background: var(\${s.variable}); border-bottom: 1px solid var(--color-border);"
                ></div>
                <div style="padding: var(--space-sm); font-size: var(--text-xs);">
                  <div style="font-weight: var(--weight-medium);">\${s.name}</div>
                  <div
                    style="font-family: var(--font-mono); color: var(--color-text-muted); font-size: var(--text-2xs); margin-top: 2px;"
                  >
                    \${s.variable}
                  </div>
                </div>
              </div>
            \`)}
        </div>
      </section>

      <!-- 6 大語意色與衍生 Dim / Border / Text -->
      <section style="margin-bottom: var(--space-xl);">
        <h2
          style="font-size: var(--text-xl); margin-bottom: var(--space-md); font-weight: var(--weight-semibold);"
        >
          Semantic Status & Actions (6 大語意狀態色)
        </h2>
        <div
          style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: var(--space-md);"
        >
          \${semanticSwatches.map(s => html\`
              <div
                style="border: 1px solid var(--color-border); border-radius: var(--radius-lg); padding: var(--space-md); background: var(--color-surface-plus);"
              >
                <div
                  style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-sm);"
                >
                  <span style="font-weight: var(--weight-semibold); font-size: var(--text-sm);"
                    >\${s.name}</span
                  >
                  <span
                    style="font-family: var(--font-mono); font-size: var(--text-2xs); color: var(--color-text-muted);"
                    >\${s.variable}</span
                  >
                </div>
                <div style="display: flex; gap: var(--space-sm); margin-bottom: var(--space-sm);">
                  <div
                    style="flex: 1; height: 36px; border-radius: var(--radius-sm); background: var(\${s.variable});"
                    title="Main"
                  ></div>
                  \${s.dimVar ? html\`
                          <div
                            style="flex: 1; height: 36px; border-radius: var(--radius-sm); background: var(\${s.dimVar}); border: 1px solid var(\${s.borderVar}); display: flex; align-items: center; justify-content: center; font-family: var(--font-mono); font-size: var(--text-2xs); color: var(\${s.textVar});"
                            title="Dim + Border + Text"
                          >
                            Dim/Tag
                          </div>
                        \` : ''}
                </div>
              </div>
            \`)}
        </div>
      </section>

      <!-- 連結文字 -->
      <section style="margin-bottom: var(--space-xl);">
        <h2
          style="font-size: var(--text-xl); margin-bottom: var(--space-md); font-weight: var(--weight-semibold);"
        >
          Link (連結文字)
        </h2>
        <div
          style="display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: var(--space-md); margin-bottom: var(--space-md);"
        >
          \${linkSwatches.map(s => html\`
              <div
                style="border: 1px solid var(--color-border); border-radius: var(--radius-md); overflow: hidden; background: var(--color-surface);"
              >
                <div style="height: 64px; background: var(\${s.variable});"></div>
                <div style="padding: var(--space-sm); font-size: var(--text-xs);">
                  <div style="font-weight: var(--weight-medium);">\${s.name}</div>
                  <div
                    style="font-family: var(--font-mono); color: var(--color-text-muted); font-size: var(--text-2xs); margin-top: 2px;"
                  >
                    \${s.variable}
                  </div>
                </div>
              </div>
            \`)}
        </div>
        <p
          style="color: var(--color-text-secondary); font-size: var(--text-sm); line-height: var(--leading-relaxed, 1.625);"
        >
          內文段落中的連結須加底線（WCAG 1.4.1）：
          <a
            href="#link-sample"
            style="color: var(--color-link); text-decoration: underline; text-underline-offset: 2px;"
            >一般狀態的連結</a
          >，滑鼠移上時為
          <span
            style="color: var(--color-link-hover); text-decoration: underline; text-underline-offset: 2px;"
            >hover 狀態的連結</span
          >。不要用 <code>--color-accent-text</code>，它和內文灰字的亮度幾乎相同。
        </p>
      </section>
    </div>
  \`
}`,...c.parameters?.docs?.source}}}})))()}u();export{c as Palette,l as __namedExportsOrder,r as default};