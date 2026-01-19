<script setup>
import { useAdventureStore } from '@/stores/adventureStore';
import { computed } from 'vue';

const store = useAdventureStore()

const gaps = computed(() => store.currentNode.gaps || [])

const handleDragStart = (event, option, gapId) => {
    try {
        event.dataTransfer.effectAllowed = 'move'
        event.dataTransfer.setData('optionId', option.id)
        event.dataTransfer.setData('gapId', gapId)

        store.setDraggedItem(option)
    } catch (error) {
        console.error('Error al iniciar arrastre: ', error)
    }
}

const handleDragEnd = () => {
    try {
        store.setDraggedItem(null)
    } catch (error) {
        console.error('Error al finalizar arrastre: ', error)
    }
}

const isOptionUsed = (optionId) => {
    return store.isOptionUsed(optionId)
}
</script>

<template>
    <div class="flex flex-col gap-4">
        <p class="text-white/90 font-medium">Opciones disponibles:</p>

        <div v-for="gap in gaps" :key="gap.id" class="bg-slate-800/50 rounded-lg p-4 backdrop-blur-sm">
            <h3 class="font-semibold mb-3 text-white/90">{{ gap.label }}:</h3>
            <div class="flex gap-2 flex-wrap">
                <div v-for="option in gap.options" :key="option.id" :draggable="!isOptionUsed(option.id)"
                    @dragstart="handleDragStart($event, option, gap.id)" @dragend="handleDragEnd" :class="['px-4 py-2 rounded-lg transition-all duration-200',
                        isOptionUsed(option.id)
                            ? 'bg-gray-600 text-gray-400 cursor-not-allowed opacity-50'
                            : 'bg-blue-500 text-white cursor-move hover:bg-blue-600 hover:scale-105 hover:shadow-lg active:scale-95'
                    ]">
                    {{ option.text }}
                </div>
            </div>
        </div>
    </div>
</template>
