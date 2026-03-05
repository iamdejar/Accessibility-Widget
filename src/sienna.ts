import runAccessibility from '@/views/menu/runAccessibility'
import { renderWidget } from '@/views/widget/widget'
import { openMenu } from '@/views/menu/menu'

import { userSettings, getSavedUserSettings } from '@/globals/userSettings'

import { pluginConfig } from './globals/pluginConfig'
import { changeLanguage } from './i18n/changeLanguage'

export default function sienna({ options }) {
  const savedSettings = getSavedUserSettings()

  Object.assign(pluginConfig, options)
  Object.assign(userSettings, savedSettings)

  runAccessibility()

  if (pluginConfig.triggerSelector) {
    const triggers = document.querySelectorAll<HTMLElement>(
      pluginConfig.triggerSelector,
    )
    triggers.forEach(($el) => {
      $el.addEventListener('click', (event) => {
        event.preventDefault()
        openMenu()
      })
    })
  } else if (!pluginConfig.hideWidget) {
    renderWidget()
  }

  return {
    changeLanguage,
    openMenu,
  }
}
