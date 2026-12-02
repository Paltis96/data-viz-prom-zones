<template>
  <div v-auto-animate v-for="(item, idx) in data" :key="idx" class="pb-4 px-2 w-full">
    <div
      @click="switchActivbe(idx)"
      class="cursor-pointer flex items-center justify-between gap-1.5 px-4 py-2 bg-surface-raised text-fg-strong"
    >
      <h2 class="md:text-lg font-medium">
        {{ item.title }}
      </h2>

      <IconPlusCircle v-if="activeItem != idx" class="block size-5 shrink-0" />
      <IconMinusCircle v-else class="block size-5 shrink-0" />
    </div>
    <div v-if="activeItem == idx">
      <p
        v-for="(descr, didx) in item.descr"
        :key="didx"
        class="px-4 pt-4 text-sm md:text-md text-fg-strong"
      >
        {{ descr }}
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import IconPlusCircle from "./icons/IconPlusCircle.vue";
import IconMinusCircle from "./icons/IconMinusCircle.vue";
defineProps(["data"]);

const activeItem = ref(-1);

function switchActivbe(idx) {
  if (activeItem.value == idx) activeItem.value = -1;
  else activeItem.value = idx;
}
</script>
