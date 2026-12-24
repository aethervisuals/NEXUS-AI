
import tkinter as tk

from interface.splash import SplashScreen
from interface.window import MainWindow


root = tk.Tk()
root.withdraw()

def open_main_window():
    root.deiconify()
    MainWindow(root)


SplashScreen(root, open_main_window)

root.mainloop()
