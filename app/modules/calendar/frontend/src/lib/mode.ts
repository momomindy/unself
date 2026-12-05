// SPDX-License-Identifier: AGPL-3.0-only
import { ref } from 'vue'

/** 生产构建始终走真实接口，开发模式可通过环境变量覆盖。 */
export type Mode = 'mock' | 'live'

const flag = import.meta.env.VITE_USE_MOCK
export const MODE_LOCKED: Mode | null = import.meta.env.PROD || flag === 'false'
  ? 'live'
  : flag === 'true' ? 'mock' : null

export const mode = ref<Mode>(MODE_LOCKED ?? 'live')
export const isMock = (): boolean => mode.value === 'mock'
