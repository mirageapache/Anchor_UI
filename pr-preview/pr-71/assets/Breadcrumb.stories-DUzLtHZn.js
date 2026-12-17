import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{l as t,m as n}from"./iframe-BtNJLBMc.js";import{a as r,o as i}from"./play-utils-JrxDf38B.js";import{t as a}from"./breadcrumb-CcEP8Na1.js";import{t as o}from"./header-UsRrsKoZ.js";var s,c,l,u,d,f;function p(){return(p=e((()=>{t(),a(),o(),r(),{expect:s}=__STORYBOOK_MODULE_TEST__,c=[{label:`首頁`,href:`#home`},{label:`開發工具`,href:`#tools`},{label:`JSON 格式化`}],l={title:`Components/Breadcrumb`,component:`aui-breadcrumb`,parameters:{docs:{description:{component:'\n**Anchor UI — Breadcrumb 麵包屑導覽 (`<aui-breadcrumb>`)**\n\n頁首的階層導覽：以 `items`（`{ label, href }` 陣列）傳入從首頁到目前頁面的各層，最後一層為目前頁面。\n\n- `<nav>` landmark（名稱取自 `label`）內的有序清單；目前頁面帶 `aria-current="page"`，分隔符號不會被讀出。\n- `href` 只接受 http(s)、`mailto:`、`tel:` 與相對路徑，其他協定與省略 `href` 的層級為純文字。\n- 空間不足時在分隔符號前後換行；可放進 `<aui-header>` 的 `breadcrumb` slot。\n'}}},argTypes:{label:{control:`text`,description:`導覽區的無障礙名稱`},separator:{control:`text`,description:`分隔符號（不會被讀出）`}},args:{label:`麵包屑`,separator:`/`}},u={render:e=>n`
    <aui-breadcrumb
      .items=${c}
      label=${e.label}
      separator=${e.separator}
    ></aui-breadcrumb>
  `,play:async({canvasElement:e})=>{let t=i(e,`aui-breadcrumb`).shadowRoot.querySelectorAll(`[aria-current="page"]`);await s(t).toHaveLength(1),await s(t[0].textContent).toBe(`JSON 格式化`)}},d={render:()=>n`
    <div style="max-width: 640px;">
      <aui-header
        heading="JSON 格式化"
        description="格式化、驗證與壓縮 JSON，所有運算都在瀏覽器內完成。"
      >
        <aui-breadcrumb slot="breadcrumb" .items=${c}></aui-breadcrumb>
      </aui-header>
    </div>
  `},f=[`Default`,`InHeader`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: args => html\`
    <aui-breadcrumb
      .items=\${trail}
      label=\${args.label}
      separator=\${args.separator}
    ></aui-breadcrumb>
  \`,
  play: async ({
    canvasElement
  }) => {
    const breadcrumb = query(canvasElement, 'aui-breadcrumb');
    const current = breadcrumb.shadowRoot!.querySelectorAll('[aria-current="page"]');
    await expect(current).toHaveLength(1);
    await expect(current[0].textContent).toBe('JSON 格式化');
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <div style="max-width: 640px;">
      <aui-header
        heading="JSON 格式化"
        description="格式化、驗證與壓縮 JSON，所有運算都在瀏覽器內完成。"
      >
        <aui-breadcrumb slot="breadcrumb" .items=\${trail}></aui-breadcrumb>
      </aui-header>
    </div>
  \`
}`,...d.parameters?.docs?.source},description:{story:`放進頁面標題區的 breadcrumb slot`,...d.parameters?.docs?.description}}}})))()}p();export{u as Default,d as InHeader,f as __namedExportsOrder,l as default};