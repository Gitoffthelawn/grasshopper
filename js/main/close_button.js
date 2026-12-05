App.add_close_button = (item, side) => {
  if (item.mode !== `tabs`) {
    return
  }

  let cb_show
  let c_side

  if (item.tab_box) {
    cb_show = App.get_setting(`show_close_button_tab_box`)
    c_side = App.get_setting(`close_button_side_tab_box`)
  }
  else {
    cb_show = App.get_setting(`show_close_button`)
    c_side = App.get_setting(`close_button_side`)
  }

  if (cb_show === `never`) {
    return
  }

  if (side !== c_side) {
    return
  }

  let btn = DOM.create(`div`, `close_button ${c_side} item_node action`)
  btn.textContent = App.get_setting(`close_button_icon`)
  item.element.append(btn)
}

App.show_close_button_menu = (item, e) => {
  let menu = App.get_setting(`close_button_menu`)

  if (!menu.length) {
    return false
  }

  let items = App.custom_menu_items({
    name: `close_button_menu`,
    item,
  })

  let element = item?.element
  let compact = App.get_setting(`compact_close_button_menu`)
  App.show_context({items, e, element, compact})
  return true
}

App.close_button_command = (what, item, e) => {
  let cmd = App.get_setting(`${what}_close_button`)
  App.run_command({cmd, item, from: `close_button`, e})
}

App.close_button_click = (item, e) => {
  App.close_button_command(`click`, item, e)
}

App.close_button_double_click = (item, e) => {
  App.close_button_command(`double_click`, item, e)
}

App.close_button_middle_click = (item, e) => {
  App.close_button_command(`middle_click`, item, e)
}

App.close_button_ctrl_click = (item, e) => {
  App.close_button_command(`ctrl_click`, item, e)
}

App.close_button_shift_click = (item, e) => {
  App.close_button_command(`shift_click`, item, e)
}

App.close_button_ctrl_shift_click = (item, e) => {
  App.close_button_command(`ctrl_shift_click`, item, e)
}

App.close_button_ctrl_middle_click = (item, e) => {
  App.close_button_command(`ctrl_middle_click`, item, e)
}

App.close_button_shift_middle_click = (item, e) => {
  App.close_button_command(`shift_middle_click`, item, e)
}

App.close_button_ctrl_shift_middle_click = (item, e) => {
  App.close_button_command(`ctrl_shift_middle_click`, item, e)
}