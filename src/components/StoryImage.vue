<script setup>
import { useAdventureStore } from '@/stores/adventureStore';
import { computed, ref } from 'vue';

const store = useAdventureStore()

const imageLoaded = ref(false)
const imageError = ref(false)

const imageSrc = computed(() => store.currentNode.image || '')

const handleImageLoad = () => {
    imageLoaded.value = true
    imageError.value = false
}

const handleImageError = () => {
    imageError.value = true
    console.error('Error al cargar la imagen: ', imageSrc.value)
}
</script>

<template>
    <div class="w-full h-full relative overflow-hidden rounded-2xl">
        <div v-if="!imageLoaded && !imageError" class="absolute inset-0 bg-slate-700/50 animate-pulse"></div>

        <img v-if="!imageError" :src="imageSrc" alt="Ilustración de la aventura" @load="handleImageLoad"
            @error="handleImageError" :class="[
                'w-full h-full object-cover shadow-lg transition-opacity duration-500',
                imageLoaded ? 'opacity-100' : 'opacity-0'
            ]" />

        <div v-else
            class="w-full h-full bg-gradient-to-br from-purple-900 to-blue-900 flex items-center justify-center">
            <div class="text-center text-white/70 p-4">
                <svg class="w-16 h-16 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <p class="text-sm">Imagen no disponible</p>
            </div>
        </div>
    </div>
</template>
