<script setup>
import { useRouter } from 'vue-router';

const router = useRouter()

function startGame() {
    router.push('/adventure')
}
</script>

<template>
    <main class="flex-grow flex items-center justify-center px-4">
        <div class="w-xl p-8 rounded-2xl bg-slate-300/20 backdrop-blur-md border border-white/15 shadow-2xl text-white">
            <h1 class="text-2xl font-bold mb-4 text-center">
                ¡BIENVENIDO AVENTURERO!
            </h1>

            <p class="mb-4 text-white/90">
                Bienvenido a tu propia aventura interactiva. En este juego, tú eres el protagonista y tus decisiones
                determinarán el curso de la historia.
            </p>

            <h2 class="font-bold text-yellow-400 mb-2">
                ¿Cómo jugar?
            </h2>

            <ul class="list-disc list-inside space-y-2 mb-4 text-white/90">
                <li>Lee la historia que se te presenta</li>
                <li>Encontrarás <span class="text-yellow-400 font-semibold">huecos en el texto</span> que debes
                    completar</li>
                <li><span class="text-yellow-400 font-semibold">Arrastra las opciones</span> disponibles a los huecos
                    correspondientes</li>
                <li>Una vez completes todos los huecos, pulsa <span
                        class="text-green-400 font-semibold">CONFIRMAR</span></li>
                <li>Tus elecciones afectarán el desarrollo de la narrativa</li>
            </ul>

            <p class="text-sm text-white/70 mb-6">
                No hay elecciones correctas o incorrectas, solo caminos diferentes que explorar.
            </p>

            <button @click="startGame"
                class="block mx-auto px-5 py-3 rounded-lg font-bold text-white bg-gradient-to-r from-yellow-500 to-orange-500 hover:scale-105 hover:shadow-xl transition-all duration-200">
                ¡Comenzar la aventura!
            </button>
        </div>
    </main>
</template>