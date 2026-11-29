<!-- SPDX-License-Identifier: AGPL-3.0-only -->
<script setup lang="ts">
import { ref } from 'vue'
import type { CalendarEvent } from '../../../src/types'
import { createEvent } from '../lib/api'
import { fromZonedInput, isValidTimezone } from '../lib/time'

const emit = defineEmits<{ created: [event: CalendarEvent] }>()
const title = ref('')
const location = ref('')
const start = ref('')
const end = ref('')
const timezone = ref('Asia/Shanghai')
const allDay = ref(false)
const rrule = ref('')
const busy = ref(false)
const error = ref('')

async function submit(): Promise<void> {
  if (!isValidTimezone(timezone.value)) {
    error.value = '时区无效，请输入有效的时区名称，例如 Asia/Shanghai。'
    return
  }
  busy.value = true
  error.value = ''
  try {
    const event = await createEvent({
      title: title.value,
      location: location.value || null,
      startAt: fromZonedInput(allDay.value ? start.value + 'T00:00' : start.value, timezone.value),
      endAt: fromZonedInput(allDay.value ? end.value + 'T00:00' : end.value, timezone.value),
      allDay: allDay.value,
      timezone: timezone.value,
      rrule: rrule.value.trim() || null,
    })
    title.value = ''
    emit('created', event)
  } catch (cause) {
    error.value = cause instanceof Error ? cause.message : '创建日程失败。'
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <details>
    <summary>创建日程</summary>
    <form @submit.prevent="submit">
      <fieldset :disabled="busy">
        <legend>新日程</legend>
        <p><label>标题 <input v-model="title" maxlength="200" required /></label></p>
        <p><label>地点 <input v-model="location" /></label></p>
        <p><label>时区 <input v-model="timezone" required /></label></p>
        <p><label><input v-model="allDay" type="checkbox" @change="start = ''; end = ''" /> 全天</label></p>
        <p><label>开始 <input v-model="start" :type="allDay ? 'date' : 'datetime-local'" required /></label></p>
        <p><label>{{ allDay ? '结束日次日' : '结束' }} <input v-model="end" :type="allDay ? 'date' : 'datetime-local'" required /></label></p>
        <p><label>重复规则 <input v-model="rrule" placeholder="FREQ=WEEKLY;COUNT=3" /></label></p>
        <button type="submit">创建</button>
      </fieldset>
      <p v-if="error" role="alert">{{ error }}</p>
    </form>
  </details>
</template>
