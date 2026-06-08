import { reactive } from 'vue'

export const dateStore = reactive({
  selectedType: null,
  selectedDate: '',
  selectedTime: '',
  notes: '',
  noCount: 0,
})