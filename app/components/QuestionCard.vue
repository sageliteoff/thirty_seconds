<template>
  <div :class="['relative w-full aspect-3/2 flex flex-col items-center', bgColor]">
    <h6 class="">Hubtel UX team</h6>

    <!-- Questions -->
    <div
      class="flex flex-1 flex-col justify-center items-center text-black text-lg font-semibold space-y-2 px-8 text-center"
    >
      <p v-for="(item, index) in questions" :key="index" class="uppercase">
        {{ item }}
      </p>
    </div>

    <h6>Hubtel UX team</h6>
  </div>
</template>

<script setup lang="ts">
interface Props {
  questions: string[];
  bgColor?: string;
}

withDefaults(defineProps<Props>(), {
  bgColor: "bg-yellow-300",
});
</script>
