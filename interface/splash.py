
import tkinter as tk


class SplashScreen:
    def __init__(self, parent, on_complete):
        self.parent = parent
        self.on_complete = on_complete
        self.progress = 0

        self.window = tk.Toplevel(parent)
        self.window.title("NEXUS AI")
        self.window.geometry("600x400")
        self.window.configure(bg="#0B1020")
        self.window.overrideredirect(True)

        self.window.update_idletasks()
        x = (self.window.winfo_screenwidth() - 600) // 2
        y = (self.window.winfo_screenheight() - 400) // 2
        self.window.geometry(f"600x400+{x}+{y}")

        self.canvas = tk.Canvas(
            self.window, bg="#0B1020",
            highlightthickness=0
        )
        self.canvas.pack(fill="both", expand=True)

        self.canvas.create_text(
            300, 75, text="NEXUS AI",
            fill="#00D9FF",
            font=("Arial", 30, "bold")
        )

        self.core = self.canvas.create_oval(
            265, 120, 335, 190,
            outline="#00D9FF", width=3
        )

        self.bar_bg = self.canvas.create_rectangle(
            100, 270, 500, 282,
            fill="#26334D", outline=""
        )

        self.bar = self.canvas.create_rectangle(
            100, 270, 100, 282,
            fill="#00D9FF", outline=""
        )

        self.status = self.canvas.create_text(
            300, 310,
            text="Initializing AI core...",
            fill="#EAF4FF",
            font=("Arial", 11)
        )

        self.animate()

    def animate(self):
        if not self.window.winfo_exists():
            return

        self.progress += 2
        self.progress = min(self.progress, 100)

        self.canvas.coords(
            self.bar, 100, 270,
            100 + 4 * self.progress, 282
        )

        pulse = 3 + (self.progress % 10)
        self.canvas.coords(
            self.core,
            265 - pulse, 120 - pulse,
            335 + pulse, 190 + pulse
        )

        if self.progress < 100:
            self.window.after(40, self.animate)
        else:
            self.window.after(700, self.finish)

    def finish(self):
        self.window.destroy()
        self.on_complete()
