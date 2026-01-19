<script setup>

import { useAudio } from '@/composables/useAudio';
import { useAdventureStore } from '@/stores/adventureStore';
import { computed } from 'vue';

const props = defineProps({
    gapId: {
        type: String,
        required: true
    }
})

const store = useAdventureStore()
const { playSound } = useAudio()

const selectedOption = computed(() => {
    const selectedId = store.selections[props.gapId]
    if (!selectedId) return null

    const options = store.getOptionsForGap(props.gapId)
    return options.find(opt => opt.id === selectedId)
})

const hasError = computed(() => {
    return !!store.errors[props.gapId]
})

const handleDragOver = (event) => {
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
}

const handleDrop = (event) => {
    event.preventDefault()
    try {
        const optionId = event.dataTransfer.getData('optionId')
        const gapId = event.dataTransfer.getData('gapId')

        if (gapId !== props.gapId) {
            console.warn('Esta opcion no pertenece a este gap')
            playSound('error')
            return
        }

        const success = store.handleDrop(props.gapId, optionId)
        if (success) {
            playSound('drop')
        }
    } catch (error) {
        console.error('Error en handleDrop: ', error)
    }
}

const clearGap = () => {
    try {
        store.clearGap(props.gapId)
        playSound('clear')
    } catch (error) {
        console.error('Error al limpiar gap: ', error)
    }
}

</script>

<template>
    <span @dragover="handleDragOver" @drop="handleDrop" :class="[
        'inline-flex items-center justify-center min-w-32 h-10 px-3 mx-1 rounded border-2 border-dashed transition-all duration-200',
        hasError
            ? 'border-red-500 bg-red-500/20 animate-pulse'
            : selectedOption
                ? 'border-green-500 bg-green-500/10'
                : 'border-gray-400 bg-white/5',
        !selectedOption && 'cursor-pointer hover:border-blue-400 hover:bg-blue-500/10'
    ]">
        <span v-if="selectedOption" class="flex items-center gap-2 text-sm font-medium">
            {{ selectedOption.text }}
            <button @click="clearGap" class="ml-1 text-red-400 hover:text-red-300 font-bold text-lg leading-none"
                title="Limpiar">×</button>
        </span>
        <span v-else class="text-gray-400 text-xs italic">
            Arrastra aquí
        </span>
    </span>
</template>
