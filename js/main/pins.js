App.pin_tab = async (id) => {
  try {
    await App.update_tab(id, {pinned: true})
  }
  catch (err) {
    App.error(err)
  }
}

App.unpin_tab = async (id) => {
  try {
    await App.update_tab(id, {pinned: false})
  }
  catch (err) {
    App.error(err)
  }
}

// Unpinned tabs go right after the remaining pins
// So unpin in reverse to keep their original order
App.change_pin_tabs = (ids, pin) => {
  return async () => {
    let list = pin ? ids : ids.slice(0).reverse()

    for (let id of list) {
      if (pin) {
        await App.pin_tab(id)
      }
      else {
        await App.unpin_tab(id)
      }
    }
  }
}

App.do_pin_tabs = (item, pin, force = false) => {
  let items = App.get_active_items({mode: `tabs`, item}).filter(x => Boolean(x.pinned) !== pin)

  if (!items.length) {
    return
  }

  if (!force) {
    force = App.check_warn(pin ? `warn_on_pin_tabs` : `warn_on_unpin_tabs`, items)
  }

  let ids = items.map(x => x.id)

  App.show_confirm({
    message: `${pin ? `Pin` : `Unpin`} items? (${ids.length})`,
    confirm_action: App.change_pin_tabs(ids, pin),
    force,
  })
}

App.pin_tabs = (item, force = false) => {
  App.do_pin_tabs(item, true, force)
}

App.unpin_tabs = (item, force = false) => {
  App.do_pin_tabs(item, false, force)
}

App.toggle_pin = (item) => {
  if (item.pinned) {
    App.unpin_tab(item.id)
  }
  else {
    App.pin_tab(item.id)
  }
}

// The first item decides the action
App.toggle_pin_tabs = (item) => {
  let active = App.get_active_items({mode: `tabs`, item})

  if (!active.length) {
    return
  }

  App.do_pin_tabs(item, !active[0].pinned)
}

App.get_last_pin_index = () => {
  let i = -1

  for (let item of App.get_items(`tabs`)) {
    if (item.pinned) {
      i += 1
    }
    else {
      return i
    }
  }

  return i
}

App.new_pin_tab = () => {
  App.open_new_tab({pinned: true})
}

App.toggle_show_pins = () => {
  let og = App.get_setting(`show_pinned_tabs`)
  App.set_setting({setting: `show_pinned_tabs`, value: !og})

  if (!og) {
    App.show_all_pins()
  }

  App.do_filter({mode: App.active_mode})
  App.toggle_message(`Pins`, `show_pinned_tabs`)
}

App.get_first_pinned_tab = () => {
  let items = App.get_items(`tabs`)
  return items.find(x => x.pinned)
}

App.first_pinned_tab = () => {
  let first = App.get_first_pinned_tab()

  if (first) {
    App.tabs_action({item: first})
  }
}

App.get_last_pinned_tab = () => {
  let items = App.get_items(`tabs`)
  return items.slice(0).reverse().find(x => x.pinned)
}

App.last_pinned_tab = () => {
  let last = App.get_last_pinned_tab()

  if (last) {
    App.tabs_action({item: last})
  }
}

App.show_all_pins = () => {
  for (let item of App.get_items(`tabs`)) {
    if (item.pinned) {
      App.show_item_2(item)
    }
  }
}

App.pin_all_tabs = () => {
  App.change_all_tabs({
    items: App.get_normal_tabs(),
    warn: `warn_on_pin_tabs`,
    message: `Pin items`,
    action: App.pin_tab,
  })
}

App.unpin_all_tabs = () => {
  App.change_all_tabs({
    items: App.get_pinned_tabs().reverse(),
    warn: `warn_on_unpin_tabs`,
    message: `Unpin items`,
    action: App.unpin_tab,
  })
}