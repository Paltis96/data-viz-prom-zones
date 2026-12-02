<template>
  <AppMapCard>
    <div class="flex justify-end items-center">
      <div class="w-full text-left text-md text-fg">{{ title }}</div>
      <slot></slot>
    </div>

    <div class="flex flex-col w-full gap-2 mt-4">
      <div class="flex h-3 gap-0.5 overflow-hidden rounded-full">
        <div
          v-for="(stop, i) in stops.slice(0, -1)"
          :key="i"
          class="flex-1"
          :style="{
            background: `linear-gradient(90deg, ${stop.color}, ${stops[i + 1].color})`,
          }"
        ></div>
      </div>

      <div class="flex h-5 gap-0.5 text-sm text-fg">
        <div v-for="(stop, i) in stops.slice(1, -1)" :key="i" class="relative flex-1">
          <span class="absolute left-full translate-x-[calc(-50%+1px)] whitespace-nowrap">
            {{ stop.value.toLocaleString("uk-UA") }}
          </span>
        </div>
        <div class="flex-1"></div>
      </div>
    </div>
  </AppMapCard>
</template>

<script setup>
import { computed } from "vue";
import AppMapCard from "./MapCard.vue";

const props = defineProps({
  title: { type: String, required: true },
  layer: { type: Object, required: true },
});

// fill-color is ["interpolate", ["linear"], input, value, colour, value, colour, ...]
const stops = computed(() => {
  const pairs = props.layer.paint["fill-color"].slice(3);
  const out = [];
  for (let i = 0; i < pairs.length; i += 2) {
    const color = pairs[i + 1];
    out.push({ value: pairs[i], color: Array.isArray(color) ? color[1] : color });
  }
  return out;
});
</script>
