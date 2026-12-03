<template>
  <AppMapCard v-if="data">
    <AppTooltip label="Закрити">
      <button
        class="absolute top-4 right-4 z-10 cursor-pointer rounded-md text-fg-subtle hover:text-fg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        aria-label="Закрити"
        @click="emit('close')"
      >
        <LucideX class="size-5" />
      </button>
    </AppTooltip>
    <h2 class="text-xl text-fg font-bold mb-2 pr-8">{{ data.street }}</h2>
    <div class="w-full inline-flex gap-4 pt-2 pb-4 border-b-1 border-line">
      <div class="inline-flex gap-2 items-center">
        <span class="text-fg-muted text-sm">Клас:</span>
        <AppBadge :label="data.class" />
      </div>
      <div class="inline-flex gap-2 items-center">
        <span class="text-fg-muted text-sm">Квартир:</span>
        <AppBadge :label="formatNum(data.apartments)" />
      </div>
    </div>
    <div class="w-full flex gap-4 pt-2 pb-4 border-b-1 border-line">
      <div class="flex flex-col gap-2 items-start w-full">
        <span class="text-fg-muted text-sm">Початкова ціна, ₴/м²:</span>
        <span class="text-3xl font-bold text-value-price">
          {{ formatNum(data.cost) }}</span
        >
      </div>
      <div class="flex flex-col gap-2 items-start w-full">
        <span class="text-fg-muted text-sm">Потенціал, млн ₴:</span>
        <span class="text-3xl font-bold text-value-potential"
          >{{ formatNum(data.money_amount_text) }}
        </span>
      </div>
    </div>
    <div class="mt-2">
      <AppToggle
      
        @checked="(e) => switchCompetitors(e)"
        :in-state="competitors"
        label="Показати конкурентів"
      />
    </div>
  </AppMapCard>
</template>

<script setup>
import { ref } from "vue";

import AppMapCard from "./MapCard.vue";
import AppBadge from "./AppBadge.vue";
import AppButton from "./AppButton.vue";
import AppToggle from "./AppToggle.vue";
import AppTooltip from "./AppTooltip.vue";
import LucideX from "./icons/LucideX.vue";

const competitors = ref(false);
const props = defineProps(["data"]);
const emit = defineEmits(["showCompetitor", "close"]);

function formatNum(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}
function switchCompetitors(e) {
  competitors.value = e;
  emit("showCompetitor", e);
}
</script>

<style lang="scss" scoped></style>
