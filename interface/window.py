
import tkinter as tk


class MainWindow:

    def __init__(self, root):
        self.root = root
        self.build()

    def build(self):

        for widget in self.root.winfo_children():
            widget.destroy()

        self.root.title("NEXUS AI")
        self.root.geometry("900x600")
        self.root.configure(bg="#0B1020")

        # Header
        header = tk.Frame(
            self.root,
            bg="#111A2E",
            height=70
        )
        header.pack(fill="x")

        tk.Label(
            header,
            text="NEXUS AI",
            font=("Arial", 22, "bold"),
            fg="#00D9FF",
            bg="#111A2E"
        ).pack(side="left", padx=25, pady=15)

        # Main content
        content = tk.Frame(
            self.root,
            bg="#0B1020"
        )
        content.pack(expand=True, fill="both")

        tk.Label(
            content,
            text="WELCOME TO NEXUS AI",
            font=("Arial", 26, "bold"),
            fg="#00D9FF",
            bg="#0B1020"
        ).pack(pady=(100, 15))

        tk.Label(
            content,
            text="Artificial Intelligence System",
            font=("Arial", 14),
            fg="#EAF4FF",
            bg="#0B1020"
        ).pack(pady=10)

        self.status = tk.Label(
            content,
            text="SYSTEM ONLINE",
            font=("Arial", 11),
            fg="#00D9FF",
            bg="#0B1020"
        )
        self.status.pack(pady=30)

        tk.Button(
            content,
            text="INITIALIZE AI",
            font=("Arial", 12, "bold"),
            bg="#00D9FF",
            fg="#0B1020",
            command=self.initialize
        ).pack(pady=15)

    def initialize(self):
        self.status.config(text="AI SYSTEM READY")
