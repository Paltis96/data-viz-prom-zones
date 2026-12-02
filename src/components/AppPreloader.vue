<template>
  <div class="fixed inset-0 z-50 grid place-content-center bg-surface/90 backdrop-blur-lg p-4">
    <span v-if="!failed" class="loader"></span>
    <div v-else class="max-w-sm text-center text-fg" role="alert">
      <p class="text-lg font-medium">Не вдалося завантажити карту</p>
      <p class="mt-2 text-sm text-fg-subtle">
        Перевірте з'єднання та спробуйте ще раз.
      </p>
      <button
        class="mt-4 rounded-md bg-accent px-3.5 py-2.5 text-sm font-medium text-on-accent hover:bg-accent-hover"
        @click="reload"
      >
        Оновити сторінку
      </button>
    </div>
  </div>
</template>

<script setup>
defineProps({ failed: { type: Boolean, default: false } });

function reload() {
  window.location.reload();
}
</script>

<style scoped>
.loader {
  position: relative;
  width: 48px;
  height: 48px;
  background: var(--ui-accent);
  transform: rotateX(65deg) rotate(45deg);
  /* transform: perspective(200px) rotateX(65deg) rotate(45deg); */
  color: var(--ui-on-accent);
  animation: layers1 1s linear infinite alternate;
}
.loader:after {
  content: "";
  position: absolute;
  inset: 0;
  background: color-mix(in srgb, var(--ui-on-accent) 70%, transparent);
  animation: layerTr 1s linear infinite alternate;
}

@keyframes layers1 {
  0% {
    box-shadow: 0px 0px 0 0px;
  }
  90%,
  100% {
    box-shadow: 20px 20px 0 -4px;
  }
}
@keyframes layerTr {
  0% {
    transform: translate(0, 0) scale(1);
  }
  100% {
    transform: translate(-25px, -25px) scale(1);
  }
}
</style>
