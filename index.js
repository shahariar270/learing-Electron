const { BrowserWindow, app } = require("electron")

const create_window = () => {
    const win = new BrowserWindow({
        width: 800,
        height: 600
    });
    win.loadFile("index.html")
}

app.whenReady().then(() => {
    create_window()
})