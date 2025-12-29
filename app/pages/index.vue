<template>
  <div class="min-h-screen bg-background text-foreground">
    <div class="container mx-auto p-8">
      <div class="flex items-center justify-between mb-6">
        <h1 class="text-3xl font-bold">2026 30 Seconds cards</h1>
        <ThemeToggle />
      </div>

      <div class="mb-6">
        <Button @click="fetchWords" :disabled="loading">
          {{ loading ? 'Loading...' : 'Fetch Words' }}
        </Button>
      </div>

      <div v-if="error" class="mb-4 p-4 bg-destructive/10 text-destructive rounded-lg">
        {{ error }}
      </div>

      <div v-if="words.length > 0" class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <QuestionCard
          v-for="(chunk, index) in chunkedWords"
          :key="index"
          :questions="chunk"
          :bg-color="index % 2 === 0 ? 'bg-blue-300' : 'bg-yellow-300'"
        />
      </div>

      <div v-else-if="!loading && hasFetched" class="text-muted-foreground">
        No words found.
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Word } from '~/core/repositories/word.repository'
import { Button } from '~/components/ui/button'
import { ThemeToggle } from '~/components/ui/theme-toggle'
import QuestionCard from '~/components/QuestionCard.vue'

const { wordService } = useServices()

const words = ref<Word[]>([])
const loading = ref(false)
const error = ref<string | null>(null)
const hasFetched = ref(false)

const chunkedWords = computed(() => {
  const wordStrings = words.value.map(w => w.word)
  const chunks: string[][] = []
  for (let i = 0; i < wordStrings.length; i += 5) {
    chunks.push(wordStrings.slice(i, i + 5))
  }
  return chunks
})

const fetchWords = async () => {
  loading.value = true
  error.value = null

  try {
    words.value = await wordService.getWords()
    hasFetched.value = true
  } catch (e: any) {
    error.value = e.message || 'Failed to fetch words'
    console.error('Error fetching words:', e)
  } finally {
    loading.value = false
  }
}
</script>

