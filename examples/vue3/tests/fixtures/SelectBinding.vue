<script setup lang="ts">
import { ref } from 'vue';
import '@anchor-ui/core/select';
import '@anchor-ui/core/segmented';

// <aui-select> / <aui-segmented> 的宣告式選項：原生 <option> 由 v-for 渲染，值以 v-model 雙向綁定
const model = ref('b');
const mode = ref('encode');
const models = ref([
  { id: 'a', name: 'Alpha' },
  { id: 'b', name: 'Beta' },
]);

defineExpose({ model, mode, models });
</script>

<template>
  <form>
    <aui-select id="model" v-model="model" name="model" placeholder="Pick a model">
      <option v-for="item in models" :key="item.id" :value="item.id">{{ item.name }}</option>
    </aui-select>
    <aui-segmented id="mode" v-model="mode" name="mode">
      <option value="encode">Encode</option>
      <option value="decode">Decode</option>
    </aui-segmented>
  </form>
</template>
