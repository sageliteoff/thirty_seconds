<script setup lang="ts">
import { Moon, Sun } from 'lucide-vue-next'
import { Button } from '@/components/ui/button'

const { isDark, toggleColorMode } = useColorMode()
</script>

<template>
  <Button
    variant="ghost"
    size="icon"
    @click="toggleColorMode"
    :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
  >
    <Sun v-if="isDark" class="size-5" />
    <Moon v-else class="size-5" />
  </Button>
</template>

