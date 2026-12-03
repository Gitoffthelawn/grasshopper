if (!window._grasshopper_boosted_) {
  let resize_timeout
  let ext_api = typeof browser !== `undefined` ? browser : chrome

  window.addEventListener(`resize`, () => {
    clearTimeout(resize_timeout)

    resize_timeout = setTimeout(() => {
      try {
        let res = ext_api.runtime.sendMessage({action: `fullscreen_change`})

        if (res && res.catch) {
          res.catch(() => {})
        }
      }
      catch (err) {
        // Ignore
      }
    }, 1000)
  })

  window._grasshopper_boosted_ = true

  // eslint-disable-next-line no-console
  console.info(`🟢 Grasshopper: Content Script Loaded`) //
}