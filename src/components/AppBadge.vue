<template>
  <div
    class="rounded-full px-2.5 py-0.5 text-sm whitespace-nowrap bg-badge/20 text-badge-fg"
  >
    {{ label }}
  </div>
</template>

<script setup>
import { defineProps } from "vue";

defineProps(["label"]);
</script>
