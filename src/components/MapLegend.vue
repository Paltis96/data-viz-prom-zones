<template>
  <AppMapCard>
    <div class="flex justify-end items-center">
      <div class="w-full text-left text-md text-fg">{{ title }}</div>
      <slot></slot>
    </div>

    <div class="flex flex-col w-full gap-2 mt-4">
      <SliderRoot
        v-model="range"
        :min="min"
        :max="max"
        :step="STEP"
        :min-steps-between-thumbs="1"
        thumb-alignment="overflow"
        class="relative flex h-3 w-full touch-none items-center select-none"
      >
        <SliderTrack
          class="relative h-3 grow overflow-hidden rounded-full"
          :style="{ background: gradient }"
        >
          <div
            v-for="stop in innerStops"
            :key="stop.value"
            class="absolute inset-y-0 w-0.5 -translate-x-1/2 bg-surface"
            :style="{ left: percent(stop.value) }"
          ></div>
          <div class="absolute inset-y-0 left-0 bg-surface/70" :style="{ width: percent(range[0]) }"></div>
          <div class="absolute inset-y-0 right-0 bg-surface/70" :style="{ left: percent(range[1]) }"></div>
        </SliderTrack>
        <SliderThumb aria-label="Мінімальна ціна" :class="thumb" />
        <SliderThumb aria-label="Максимальна ціна" :class="thumb" />
      </SliderRoot>

      <div class="relative h-5 text-sm text-fg">
        <span
          v-for="stop in innerStops"
          :key="stop.value"
          class="absolute -translate-x-1/2 whitespace-nowrap"
          :style="{ left: percent(stop.value) }"
        >
          {{ stop.value.toLocaleString("uk-UA") }}
        </span>
      </div>
    </div>
  </AppMapCard>
</template>

<script setup>
import { computed, ref } from "vue";
import { watchDebounced } from "@vueuse/core";
import { SliderRoot, SliderThumb, SliderTrack } from "reka-ui";
import AppMapCard from "./MapCard.vue";

const STEP = 5000;

const props = defineProps({
  title: { type: String, required: true },
  layer: { type: Object, required: true },
});
const emit = defineEmits(["filter"]);

// fill-color is ["interpolate", ["linear"], input, value, colour, value, colour, ...]
const [, , input, ...pairs] = props.layer.paint["fill-color"];
const stops = [];
for (let i = 0; i < pairs.length; i += 2) {
  const color = pairs[i + 1];
  stops.push({ value: pairs[i], color: Array.isArray(color) ? color[1] : color });
}
const min = stops[0].value;
const max = stops.at(-1).value;
const innerStops = stops.slice(1, -1);

const percent = (value) => `${((value - min) / (max - min)) * 100}%`;

const gradient = `linear-gradient(90deg, ${stops
  .map((s) => `${s.color} ${percent(s.value)}`)
  .join(", ")})`;

const range = ref([min, max]);

// the ::after is an invisible 32px grab area around the 16px dot
const thumb =
  "block size-4 cursor-pointer rounded-full border-2 border-surface bg-fg-strong outline-none " +
  "focus-visible:border-accent-active after:absolute after:-inset-2 after:rounded-full after:content-['']";

const filter = computed(() => [
  "all",
  [">=", input, range.value[0]],
  ["<=", input, range.value[1]],
]);

watchDebounced(filter, (value) => emit("filter", value), { debounce: 300 });
</script>
