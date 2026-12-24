
import tkinter as tk

# NEXUS AI
# Main application

root = tk.Tk()

root.title("NEXUS AI")
root.geometry("900x600")
root.minsize(700, 450)

BG = "#0B1020"
ACCENT = "#00D9FF"
TEXT = "#EAF4FF"

root.configure(bg=BG)

title = tk.Label(
    root,
    text="NEXUS AI",
    font=("Arial", 32, "bold"),
    fg=ACCENT,
    bg=BG
)
title.pack(pady=50)

status = tk.Label(
    root,
    text="AI CORE INITIALIZING...",
    font=("Arial", 12),
    fg=TEXT,
    bg=BG
)
status.pack(pady=10)

info = tk.Label(
    root,
    text="Artificial Intelligence System",
    font=("Arial", 14),
    fg="#8495B5",
    bg=BG
)
info.pack(pady=20)

root.mainloop()
