
import tkinter as tk

from interface.splash import SplashScreen

root = tk.Tk()
root.title("NEXUS AI")
root.geometry("900x600")
root.configure(bg="#0B1020")
root.withdraw()


def open_main_window():
    root.deiconify()

    title = tk.Label(
        root,
        text="NEXUS AI",
        font=("Arial", 32, "bold"),
        fg="#00D9FF",
        bg="#0B1020"
    )
    title.pack(pady=50)

    info = tk.Label(
        root,
        text="Artificial Intelligence System",
        font=("Arial", 14),
        fg="#EAF4FF",
        bg="#0B1020"
    )
    info.pack(pady=20)


splash = SplashScreen(root, open_main_window)

root.mainloop()
