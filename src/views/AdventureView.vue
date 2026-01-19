<script setup>
import ActionButton from '@/components/ActionButton.vue';
import OptionsPanel from '@/components/OptionsPanel.vue';
import StoryImage from '@/components/StoryImage.vue';
import StoryText from '@/components/StoryText.vue';
import { useAudio } from '@/composables/useAudio';
import { useAdventureStore } from '@/stores/adventureStore';
import { computed, onMounted, ref, watch } from 'vue';

const store = useAdventureStore()
const { initSounds, playSound } = useAudio()
const showErrorMessage = ref(false)

onMounted(() => {
    initSounds()

    if (!store.currentNode) {
        store.startAdventure()
    }
})

const currentTitle = computed(() => store.currentNode.title || '')
const isEnding = computed(() => store.isEnding)
const hasGaps = computed(() => store.currentNode.gaps && store.currentNode.gaps.length > 0)

const handleClear = () => {
    try {
        store.clearSelections()
        showErrorMessage.value = false
        playSound('clear')
    } catch (error) {
        console.error('Error al limpiar: ', error)
    }
}

const handleConfirm = () => {
    try {
        showErrorMessage.value = false

        const success = store.confirmAndContinue()

        if (!success && store.hasErrors) {
            showErrorMessage.value = true
            playSound('error')

            setTimeout(() => {
                showErrorMessage.value = false
            }, 3000)
        } else if (success) {
            playSound('success')
        }
    } catch (error) {
        console.error('Error al confirmar: ', error)
    }
}

watch(() => store.showConfetti, (newVal) => {
    if (newVal) {
        playConfettiEffect()
    }
})

const playConfettiEffect = () => {
    console.log('Historia completada!')
}
</script>


<template>
    <main class="flex flex-col items-center justify-center px-4 py-8 w-full">
        <Transition enter-active-class="transition ease-out duration-200" enter-from-class="opacity-0 -translate-y-4"
            enter-to-class="opacity-100 translate-y-0" leave-active-class="transition ease-in duration-150"
            leave-from-class="opacity-100 translate-y-0" leave-to-class="opacity-0 -translate-y-4">
            <div v-if="showErrorMessage"
                class="fixed top-20 left-1/2 -translate-x-1/2 bg-red-500 text-white px-6 py-3 rounded-lg shadow-2xl z-50 flex items-center gap-2">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                        clip-rule="evenodd" />
                </svg>
                <span class="font-medium">Por favor, completa todos los huecos correctamente</span>
            </div>
        </Transition>

        <Transition enter-active-class="transition ease-out duration-500" enter-from-class="opacity-0 scale-50"
            enter-to-class="opacity-100 scale-100">
            <div v-if="store.showConfetti"
                class="fixed inset-0 pointer-events-none z-50 flex items-center justify-center">
                <div class="text-8xl animate-bounce">
                    🎉
                </div>
            </div>
        </Transition>

        <div class="flex flex-col lg:flex-row w-full max-w-[70%] gap-8">
            <div
                class="lg:basis-3/5 w-[90%] lg:w-auto mx-auto p-8 rounded-2xl bg-slate-300/20 backdrop-blur-md border border-white/15 shadow-2xl text-white">
                <h2 class="text-xl font-bold mb-4 text-yellow-400">{{ currentTitle }}</h2>

                <StoryText class="mb-6" />

                <div v-if="hasGaps && !isEnding" class="mt-6">
                    <OptionsPanel />
                </div>

                <div v-if="isEnding" class="mt-6 p-4 bg-green-500/20 border border-green-500/50 rounded-lg">
                    <p class="text-green-300 font-semibold text-center">
                        🎊 ¡Has completado esta aventura! 🎊
                    </p>
                </div>
            </div>

            <div class="lg:basis-2/5 w-[90%] lg:w-auto mx-auto flex items-center justify-center">
                <div class="w-full aspect-[3/4]">
                    <StoryImage />
                </div>
            </div>
        </div>

        <div class="flex gap-4 mt-8" v-if="!isEnding">
            <ActionButton variant="secondary" @click="handleClear"
                :disabled="Object.keys(store.selections).length === 0">
                Limpiar
            </ActionButton>

            <ActionButton variant="success" @click="handleConfirm" :loading="store.isValidating">
                Confirmar
            </ActionButton>
        </div>

        <div class="flex gap-4 mt-8" v-else>
            <ActionButton variant="primary" @click="store.startAdventure">
                Jugar de nuevo
            </ActionButton>
        </div>
    </main>
</template>

<style scoped>
@keyframes bounce {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-20px);
  }
}
</style>
