App.save_memory = () => {
  App.stor_save_memory()
}

App.setup_memory = () => {
  if (App.memory.last_command) {
    App.last_command = App.clone(App.memory.last_command)
  }

  if (!App.memory.last_settings) {
    App.memory.last_settings = {}
  }
}

App.mem_last_command = () => {
  let last = App.last_command

  if (!last) {
    return
  }

  let obj = {
    cmd: last.cmd,
    from: last.from,
  }

  if (last.item) {
    obj.item_id = last.item.id
    obj.item_mode = last.item.mode
  }

  App.memory.last_command = obj
  App.save_memory()
}