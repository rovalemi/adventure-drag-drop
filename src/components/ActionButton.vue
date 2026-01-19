<script setup>
import { computed } from 'vue';

const props = defineProps({
    variant: {
        type: String,
        default: 'primary',
        validator: (value) => ['primary', 'secondary', 'danger', 'success'].includes(value)
    },
    disabled: {
        type: Boolean,
        default: false
    },
    loading: {
        type: Boolean,
        default: false
    }
})

const emit = defineEmits(['click'])

const buttonClasses = computed(() => {
    const base = 'px-6 py-3 rounded-lg font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed'

    const variants = {
        primary: 'bg-blue-500 text-white hover:bg-blue-600 hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl',
        secondary: 'bg-gray-500 text-white hover:bg-gray-600 hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl',
        danger: 'bg-red-500 text-white hover:bg-red-600 hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl',
        success: 'bg-green-500 text-white hover:bg-green-600 hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl'
    }

    return `${base} ${variants[props.variant]}`
})

const handleClick = () => {
    if (!props.disabled && !props.loading) {
        emit('click')
    }
}
</script>

<template>
    <button :class="buttonClasses" :disabled="disabled || loading" @click="handleClick">
        <span v-if="loading" class="inline-block mr-2">
            <svg class="animate-spin h-5 w-5 inline" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z">
                </path>
            </svg>
        </span>
        <slot></slot>
    </button>
</template>
