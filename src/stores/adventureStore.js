import { getNextNode, stories } from "@/data/stories";
import { defineStore } from "pinia";

export const useAdventureStore = defineStore('adventure', {
    state: () => ({
        currentNode: stories.start,
        selections: {},
        errors: {},
        draggedItem: null,
        history: ['start'],
        isValidating: false,
        showConfetti: false
    }),

    getters: {
        /**
         * Verifica si todos los campos estan completos
         */
        areAllGapsFilled: (state) => {
            if (!state.currentNode.gaps || state.currentNode.gaps.length === 0) {
                return true
            }

            return state.currentNode.gaps.every(gap => 
                state.selections[gap.id] !== undefined && state.selections[gap.id] !== null
            )
        },

        /**
         * Verifica si hay algun error de validacion
         */
        hasErrors: (state) => {
            return Object.keys(state.errors).length > 0
        },

        /**
         * Obtiene el texto con los gaps reemplazados por los valores seleccionados
         */
        processedText: (state) => {
            if (!state.currentNode.text) return ''

            let text = state.currentNode.text

            state.currentNode.gaps?.forEach(gap => {
                const selectedId = state.selections[gap.id]
                let replacement = ''

                if (selectedId) {
                    const selectedOption = gap.options.find(opt => opt.id === selectedId)
                    replacement = selectedOption ? selectedOption.text : ''
                }
                
                text = text.replace(`{{${gap.id}}`, replacement)
            })

            return text
        },

        /**
         * Verifica si estamos en un nodo final
         */
        isEnding: (state) => {
            return state.currentNode.isEnding === true
        },

        /**
         * Obtiene las opciones para un gap especifico
         */
        getOptionsForGap: (state) => (gapId) => {
            const gap = state.currentNode.gaps?.find(g => g.id === gapId)
            return gap ? gap.options : []
        },

        /**
         * Verifica si una opcion ya esta siendo usada en otro gap
         */
        isOptionUsed: (state) => (optionId) => {
            return Object.values(state.selections).includes(optionId)
        }
    },

    actions: {
        /**
         * Inicia o reinicia la aventura
         */
        startAdventure() {
            try {
                this.currentNode = stories.start
                this.selections = {}
                this.errors = {}
                this.draggedItem = null,
                this.history = ['start'],
                this.isValidating = false,
                this.showConfetti = false
            } catch (error) {
                console.error('Error al iniciar la aventura: ', error)
            }
        },

        /**
         * Establece el item que esta siendo arrastrado
         */
        setDraggedItem(item) {
            try {
                this.draggedItem = item
            } catch (error) {
                console.error('Error al establecer item arrastrado: ', error)
            }
        },

        /**
         * Maneja el drop de un item en un gap
         */
        handleDrop(gapId, optionId) {
            try {
                const gap = this.currentNode.gaps?.find(g => g.id === gapId)
                if (!gap) {
                    console.error(`Gap ${gapId} no encontrado`)
                    return false
                }

                const validOption = gap.options.find(opt => opt.id === optionId)
                if (!validOption) {
                    console.error(`Option ${optionId} no valida para gap ${gapId}`)
                    return false
                }

                if (this.selections[gapId]) {
                    delete this.selections[gapId]
                }

                this.selections[gapId] = optionId

                if (this.errors[gapId]) {
                    delete this.errors[gapId]
                }

                return true
            } catch (error) {
                console.error('Error al manejar drop: ', error)
                return false
            }
        },

        /**
         * Limpia todas las selecciones
         */
        clearSelections() {
            try {
                this.selections = {}
                this.errors = {}
            } catch (error) {
                console.error('Error al limpiar selecciones: ', error)
            }
        },

        /**
         * Limpia la seleccion de un gap especifico
         */
        clearGap(gapId) {
            try {
                if (this.selections[gapId]) {
                    delete this.selections[gapId]
                }
                if (this.errors[gapId]) {
                    delete this.errors[gapId]
                }
            } catch (error) {
                console.error('Error al limpiar gap: ', error)
            }
        },

        /**
         * Valida las selecciones actuales
         */
        validate() {
            try {
                this.isValidating = true
                this.errors = {}

                if (!this.currentNode.gaps || this.currentNode.gaps.length === 0) {
                    return true
                }

                let isValid = true

                this.currentNode.gaps.forEach(gap => {
                    if (!this.selections[gap.id]) {
                        this.errors[gap.id] = 'Este campo es requerido'
                        isValid = false
                    }
                })

                this.isValidating = false
                return isValid
            } catch (error) {
                console.error('Error al validar: ', error)
                this.isValidating = false
                return false
            }
        },

        /**
         * Avanza a la siguiente parte de la historia
         */
        confirmAndContinue() {
            try {
                if (!this.validate()) {
                    return false
                }

                if (this.isEnding) {
                    this.showConfetti = true
                    return true
                }

                const nextNode = getNextNode(this.currentNode.id, this.selections)

                if (!nextNode) {
                    console.error('No se pudo determinar el siguiente nodo')
                    return false
                }

                this.currentNode = nextNode
                this.history.push(nextNode.id)
                this.selections = {}
                this.errors = {}

                if (nextNode.isEnding) {
                    this.showConfetti = true
                }

                return true
            } catch (error) {
                console.error('Error al confirmar y continuar: ', error)
                return false
            }
        },

        /**
         * Navega hacia atras en la historia
         */
        goBack() {
            try {
                if (this.history.length <= 1) {
                    return false
                }

                this.history.pop()

                const previousNodeId = this.history[this.history.length - 1]
                const previousNode = stories[previousNodeId]

                if (!previousNode) {
                    return false
                }

                this.currentNode = previousNode
                this.selections = {}
                this.errors = {}
                this.showConfetti = false

                return true
            } catch (error) {
                console.error('Error al retroceder: ', error)
                return false
            }
        }
    }
})
