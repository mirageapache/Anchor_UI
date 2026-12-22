<script setup lang="ts">
// TASK-502：Vue 範本型別（@anchor-ui/core/vue）的正反例，由 vue-tsc 檢查（pnpm typecheck:examples）。
// 正確寫法必須通過；標記 @vue-expect-error 的錯誤寫法必須報錯——型別宣告失效時，
// 這些標記會變成「沒有對應錯誤的 @vue-expect-error」而讓型別檢查失敗。
// 本檔不會被應用程式引用，只供型別檢查。
import type {
  ButtonVariant,
  FileDropDetail,
  ModalHideDetail,
  TabsChangeDetail,
  SegmentedOption,
} from '@anchor-ui/core';

const variant: ButtonVariant = 'primary';
const options: SegmentedOption[] = [
  { value: 'a', label: 'A' },
  { value: 'b', label: 'B' },
];

function onDrop(event: CustomEvent<FileDropDetail>): number {
  return event.detail.files.length;
}
function onHide(event: CustomEvent<ModalHideDetail>): string {
  return event.detail.reason;
}
function onTabChange(event: CustomEvent<TabsChangeDetail>): string {
  return event.detail.value;
}
function onAnyEvent(event: Event): string {
  return event.type;
}
function onWrongDetail(event: CustomEvent<{ value: number }>): number {
  return event.detail.value;
}
</script>

<template>
  <!-- 屬性：使用元件的型別（ButtonVariant、SegmentedOption[]、CardHeadingLevel） -->
  <aui-button :variant="variant" size="sm" full-width>OK</aui-button>
  <!-- @vue-expect-error variant 不是 ButtonVariant -->
  <aui-button variant="bogus">x</aui-button>
  <!-- @vue-expect-error size 不是 ButtonSize -->
  <aui-button size="xl">x</aui-button>

  <aui-segmented :options="options" value="a"></aui-segmented>
  <!-- @vue-expect-error options 必須是 SegmentedOption[] -->
  <aui-segmented :options="['a', 'b']"></aui-segmented>

  <!-- Tabs：value 加 aui-change -->
  <aui-tabs value="a" activation="manual" @aui-change="onTabChange">
    <button slot="tab" value="a">A</button>
    <div>a</div>
  </aui-tabs>
  <!-- @vue-expect-error activation 只能是 auto / manual -->
  <aui-tabs activation="click"></aui-tabs>

  <!-- Select：選項為原生 <option>，值以 v-model 或 value 綁定 -->
  <aui-select value="a" name="model" placeholder="Pick" required="" @change="onAnyEvent">
    <option value="a">A</option>
  </aui-select>
  <!-- @vue-expect-error placeholder 必須是字串 -->
  <aui-select :placeholder="1"></aui-select>

  <!-- Switch / Checkbox：綁定 checked（不是 v-model），靜態布林 attribute 以空字串撰寫 -->
  <aui-switch :checked="true" name="sync" @change="onAnyEvent"></aui-switch>
  <aui-checkbox checked="" indeterminate="" required=""></aui-checkbox>
  <!-- @vue-expect-error checked 必須是布林 -->
  <aui-switch :checked="'yes'"></aui-switch>

  <!-- Spinner / Progress：value 是數字；不確定狀態用 indeterminate（:value 改回 null 時 Vue 會寫入 0） -->
  <aui-spinner size="sm" label=""></aui-spinner>
  <aui-progress :value="40" :max="200" label="上傳"></aui-progress>
  <aui-progress :value="null"></aui-progress>
  <aui-progress :value="0" :indeterminate="true"></aui-progress>
  <aui-progress indeterminate=""></aui-progress>
  <!-- @vue-expect-error size 只能是 sm / md / lg -->
  <aui-spinner size="xl"></aui-spinner>
  <!-- @vue-expect-error value 必須是數字 -->
  <aui-progress :value="true"></aui-progress>

  <aui-card heading="Card" :heading-level="2"></aui-card>
  <!-- @vue-expect-error heading-level 只能是 1 ~ 6 -->
  <aui-card heading="Card" :heading-level="9"></aui-card>

  <!-- 布林屬性以 kebab-case 綁定 null 會移除 attribute（README 的建議寫法） -->
  <aui-button :full-width="false || null">x</aui-button>

  <!-- 靜態 attribute：數值、布林與 JSON 以字串撰寫 -->
  <aui-card heading="Card" heading-level="2" lines="3"></aui-card>
  <aui-input rows="4" multiline disabled=""></aui-input>
  <aui-input type="number" min="1" max="50" step="any" inputmode="decimal"></aui-input>
  <aui-input type="number" :min="1" :max="50" :step="0.5"></aui-input>
  <aui-tooltip content="tip" delay="300"></aui-tooltip>
  <aui-modal close-on-escape="false" close-on-backdrop="false"></aui-modal>
  <aui-segmented options='[{"value":"a","label":"A"}]'></aui-segmented>
  <!-- @vue-expect-error heading-level 的靜態值只能是 "1" ~ "6" -->
  <aui-card heading="Card" heading-level="9"></aui-card>
  <!-- @vue-expect-error lines 必須是數字字串 -->
  <aui-card heading="Card" lines="three"></aui-card>
  <!-- @vue-expect-error 一般布林 attribute 的 "false" 仍代表 true（只有 close-on-escape 等可寫 "false"） -->
  <aui-button full-width="false">x</aui-button>

  <!-- 事件：處理器的參數帶入 detail 型別；行內函式的參數自動推斷 -->
  <aui-dropzone
    @aui-file-drop="onDrop"
    @aui-file-reject="(event) => event.detail.rejections.map((item) => item.reason)"
  ></aui-dropzone>
  <!-- @vue-expect-error 處理器要求的 detail 型別與 aui-file-drop 不符 -->
  <aui-dropzone @aui-file-drop="onWrongDetail"></aui-dropzone>
  <aui-modal @aui-hide="onHide" @aui-after-hide="onAnyEvent"></aui-modal>
  <!-- @vue-expect-error aui-show 沒有 detail.reason -->
  <aui-modal @aui-show="(event) => event.detail.reason"></aui-modal>
</template>
