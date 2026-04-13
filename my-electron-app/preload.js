const { contextBridge } = require('electron')

// This right here exposes these functions in the window. Moreover, we can expose some APIs to the window renderer process that would not be available otherwise.
//
// In this example here, we are exposing three functions:
// 1. node: This is a function that returns the version of node that is currently running.
// 2. chrome: This is a function that returns the version of chrome that is currently being used to render the GUI.
// 3. electron: This is a function that returns the version of electron that is being used to run the application.
//
// This can also be used to expose other "restricted" operations to the window process. Examples include:
// 1. OS Operations
//   - File system operations
//   - Child Process Operations
// 2. Native modules
contextBridge.exposeInMainWorld('versions', {
  node: () => process.versions.node,
  chrome: () => process.versions.chrome,
  electron: () => process.versions.electron
})