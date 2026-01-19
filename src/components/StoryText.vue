<script setup>
import { useAdventureStore } from '@/stores/adventureStore';
import GapComponent from './GapComponent.vue';
import { computed } from 'vue';

const store = useAdventureStore()

const textParts = computed(() => {
    const text = store.currentNode.text || ''
    const parts = []
    const gapRegex = /\{\{(gap\d+)\}\}/g

    let lastIndex = 0
    let match

    while ((match = gapRegex.exec(text)) !== null) {
        if (match.index > lastIndex) {
            parts.push({
                type: 'text',
                content: text.substring(lastIndex, match.index)
            })
        }

        parts.push({
            type: 'gap',
            gapId: match[1]
        })

        lastIndex = match.index + match[0].length
    }

    if (lastIndex < text.length) {
        parts.push({
            type: 'text',
            content: text.substring(lastIndex)
        })
    }

    return parts
})
</script>

<template>
    <div class="text-white/90 leading-relaxed text-base">
        <template v-for="(part, index) in textParts" :key="index">
            <span v-if="part.type === 'text'">{{ part.content }}</span>
            <GapComponent v-else-if="part.type === 'gap'" :gap-id="part.gapId" />
        </template>
    </div>
</template>
