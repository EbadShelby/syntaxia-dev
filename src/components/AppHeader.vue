<script setup lang="ts">
import { RouterLink } from 'vue-router'
import SearchBar from '@/components/SearchBar.vue'
import GitHubStarButton from '@/components/GitHubStarButton.vue'
</script>

<template>
  <!-- Sticky header with home icon + language nav -->
  <header
    class="sticky top-0 z-50 border-b border-neutral-gray bg-neutral-black/90 backdrop-blur-sm"
  >
    <div class="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
      <!-- Home icon & Wordmark -->
      <RouterLink to="/" class="flex items-center gap-2.5 group">
        <div
          class="flex items-center justify-center w-9 h-9 border border-neutral-gray rounded-md group-hover:border-primary-lightgreen transition-colors bg-neutral-black"
        >
          <img src="/syntaxia.png" alt="Syntaxia" class="w-6 h-6 object-contain" />
        </div>
        <span
          class="text-white font-fun text-lg tracking-widest group-hover:glow-text transition-all hidden sm:block"
        >
          SYNTAXIA
        </span>
      </RouterLink>

      <!-- Right section: Search + GitHub -->
      <div class="flex items-center gap-4 md:gap-6">
        <SearchBar />

        <!-- GitHub Star -->
        <GitHubStarButton />
      </div>
    </div>
  </header>
</template>
