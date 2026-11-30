<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { GITHUB_REPO_URL, formatStarCount, useGitHubStars } from '@/utils/githubStars'

const { starCount, fetchGitHubStars } = useGitHubStars()

const formattedStars = computed(() =>
  starCount.value === null ? null : formatStarCount(starCount.value),
)

const ariaLabel = computed(() => {
  if (starCount.value === null) return 'Star Syntaxia on GitHub'
  const unit = starCount.value === 1 ? 'star' : 'stars'
  return `Star Syntaxia on GitHub (${starCount.value.toLocaleString()} ${unit})`
})

onMounted(() => {
  void fetchGitHubStars()
})
</script>

<template>
  <a
    :href="GITHUB_REPO_URL"
    target="_blank"
    rel="noopener noreferrer"
    :aria-label="ariaLabel"
    :title="ariaLabel"
    class="flex items-center gap-1.5 shrink-0 px-2.5 py-1 text-xs font-base text-neutral-400 hover:text-white border border-neutral-gray rounded-md hover:border-neutral-500 transition-colors bg-neutral-black"
  >
    <img src="/github_dark.svg" alt="" aria-hidden="true" class="w-4 h-4 opacity-80" />
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      class="w-3.5 h-3.5 text-yellow-500/90"
    >
      <path
        fill-rule="evenodd"
        d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z"
        clip-rule="evenodd"
      />
    </svg>
    <span v-if="formattedStars !== null" class="tabular-nums">{{ formattedStars }}</span>
  </a>
</template>
