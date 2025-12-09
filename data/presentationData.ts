export interface PresentationSlide {
  type: 'hero' | 'code' | 'closing';
  title?: string;
  code?: string;
  description?: string;
}

export const presentationSteps: PresentationSlide[] = [
  {
    type: 'hero'
  },
  {
    type: 'code',
    title: "1. Imports & Konfigurasi Visual",
    code: `import json
import os
import random
import time
import sys
from typing import List, Dict, Any

# ==========================================
# 🎨 VISUAL STYLING & CONFIG
# ==========================================

# ANSI Colors untuk terminal
class Colors:
    HEADER = '\\033[95m'
    BLUE = '\\033[94m'
    CYAN = '\\033[96m'
    GREEN = '\\033[92m'
    WARNING = '\\033[93m'  # Kuning
    FAIL = '\\033[91m'     # Merah
    ENDC = '\\033[0m'      # Reset warna
    BOLD = '\\033[1m'
    UNDERLINE = '\\033[4m'

DATA_FILE = "cloud_server_data.json"
ServerRecord = Dict[str, Any]
ServerDataSet = List[ServerRecord]`,
    description: "Langkah pertama adalah **Persiapan Lingkungan**.\n\nSaya mengimpor library penting seperti `json` (database), `random` (simulasi), dan `os` (sistem). Saya juga membuat Class `Colors` untuk kode warna ANSI.\n\n💡 **Konsep Dasar:**\n- **`import`**: Perintah untuk memanggil pustaka (library) kode eksternal agar bisa digunakan dalam program kita.\n- **`class`**: Cetak biru (blueprint) untuk membuat objek. Di sini digunakan untuk mengelompokkan variabel warna."
  },
  {
    type: 'code',
    title: "2a. Helper Functions (System)",
    code: `# ==========================================
# 🛠️ HELPER FUNCTIONS (Visuals)
# ==========================================

def clear_screen():
    """Membersihkan layar dengan dukungan Google Colab."""
    try:
        # Cek jika berjalan di Google Colab / Jupyter
        from IPython.display import clear_output
        clear_output(wait=True)
    except ImportError:
        # Jika di Terminal biasa (Windows/Linux)
        os.system("cls" if os.name == "nt" else "clear")

def print_banner():
    """Menampilkan ASCII Art Header."""
    banner = f"""{Colors.CYAN}{Colors.BOLD}
   ______ __                     __  __  __
  / ____// /____  __  __ ____   / / / / / /__  __
 / /    / // __ \\/ / / // __ \\ / / / / / // / / /
/ /___ / // /_/ // /_/ // /_/ // /_/ // // /_/ /
\\____//_/ \\____/ \\__,_//_____/ \\____//_/ \\__,_/
       -- SERVER MANAGEMENT SIMULATOR BY FTR--
    {Colors.ENDC}"""
    print(banner)`,
    description: "Fungsi pembantu untuk membersihkan layar (`clear_screen`) dan menampilkan judul (`print_banner`).\n\n💡 **Konsep Dasar:**\n- **`def`**: Kependekan dari *define*, kata kunci wajib untuk membuat/mendefinisikan fungsi baru.\n- **`try...except`**: Blok penanganan error. Python akan mencoba menjalankan kode di `try`, jika gagal (error), maka akan menjalankan blok `except` alih-alih menghentikan program (crash)."
  },
  {
    type: 'code',
    title: "2b. Helper Functions (Visual)",
    code: `def draw_progress_bar(percentage: float, width: int = 10) -> str:
    """Membuat visual bar chart sederhana: [|||||     ]"""
    filled_length = int(width * percentage // 100)
    bar = '█' * filled_length + '░' * (width - filled_length)
    
    # Tentukan warna berdasarkan load
    color = Colors.GREEN
    if percentage > 50: color = Colors.WARNING
    if percentage > 80: color = Colors.FAIL
    
    return f"{color}[{bar}] {percentage:>5.1f}%{Colors.ENDC}"

def print_table_header():
    """Mencetak header tabel dashboard."""
    print(f"{Colors.HEADER}{'ID':<8} | {'NAMA SERVER':<15} | {'LOKASI':<10} | {'STATUS':<10} | {'CPU LOAD':<18} | {'RAM LOAD':<18} | {'UPTIME'}{Colors.ENDC}")
    print("-" * 105)`,
    description: "Fungsi untuk membuat grafik batang visual dan mencetak header tabel.\n\n💡 **Konsep Dasar:**\n- **`return`**: Mengakhiri fungsi dan mengembalikan nilai ke pemanggilnya.\n- **Type Hinting** (`-> str`): Memberitahu programmer bahwa fungsi ini akan menghasilkan data berupa teks (String)."
  },
  {
    type: 'code',
    title: "3. File Handling (JSON)",
    code: `# ==========================================
# 💾 FILE HANDLING
# ==========================================

def load_data(filename: str) -> ServerDataSet:
    if not os.path.exists(filename): return []
    try:
        with open(filename, "r") as f: return json.load(f)
    except: return []

def save_data(filename: str, data: ServerDataSet) -> None:
    with open(filename, "w") as f: json.dump(data, f, indent=4)
    print(f"\\n{Colors.GREEN}✅ Data tersimpan otomatis.{Colors.ENDC}")
    time.sleep(1)`,
    description: "Menangani penyimpanan dan pembacaan data JSON agar data tidak hilang saat program ditutup.\n\n💡 **Konsep Dasar:**\n- **`with open(...)`**: Cara aman membuka file. Blok `with` otomatis menutup file setelah selesai, mencegah kebocoran memori.\n- **Mode File**: `'r'` artinya *read* (baca), `'w'` artinya *write* (tulis)."
  },
  {
    type: 'code',
    title: "4. Logika Simulasi 'Hidup'",
    code: `# ==========================================
# 🎮 LOGIC SIMULASI & CRUD
# ==========================================

def simulate_activity(data: ServerDataSet) -> ServerDataSet:
    """Mengupdate statistik server agar terlihat 'hidup'."""
    for server in data:
        if server["status"] == "Aktif":
            server["uptime"] += 1
            
            # Simulasi fluktuasi CPU
            change = random.uniform(-5.0, 5.0)
            server["penggunaan_cpu"] = max(0.0, min(100.0, server["penggunaan_cpu"] + change))
            
            # Simulasi fluktuasi RAM
            change_ram = random.uniform(-2.0, 2.0)
            server["penggunaan_memori"] = max(0.0, min(100.0, server["penggunaan_memori"] + change_ram))
            
            # Random event: Server crash jarang terjadi (1% chance)
            if random.random() < 0.01: 
                server["status"] = "CRASHED"
                server["penggunaan_cpu"] = 0.0
                
    return data`,
    description: "Jantung simulasi. Membuat CPU dan RAM naik turun secara acak.\n\n💡 **Konsep Dasar:**\n- **`for server in data`**: Perulangan (*Loop*). Kode di dalamnya akan dijalankan untuk setiap item (server) yang ada di dalam list `data`.\n- **Aritmatika**: `+= 1` adalah cara singkat menulis `x = x + 1`."
  },
  {
    type: 'code',
    title: "5. Fitur: Create Server",
    code: `def create_server(data: ServerDataSet) -> ServerDataSet:
    print(f"\\n{Colors.CYAN}--- ➕ DEPLOY SERVER BARU ---{Colors.ENDC}")
    new_server = {
        "id": input("ID Server (unik) : "),
        "nama": input("Nama Server    : "),
        "lokasi": input("Lokasi Datacenter: "),
        "status": "Aktif",
        "uptime": 0,
        "penggunaan_cpu": random.uniform(10, 30), # Start load
        "penggunaan_memori": random.uniform(10, 20)
    }
    data.append(new_server)
    print(f"{Colors.GREEN}Server berhasil di-deploy!{Colors.ENDC}")
    time.sleep(1)
    return data`,
    description: "Meminta input user untuk membuat server baru.\n\n💡 **Konsep Dasar:**\n- **Dictionary** (`{...}`): Struktur data yang menyimpan pasangan kunci (*key*) dan nilai (*value*). Contoh: `\"nama\": \"Server1\"`.\n- **`input()`**: Fungsi untuk mengambil teks yang diketikkan user dari keyboard."
  },
  {
    type: 'code',
    title: "6. Fitur: Read Dashboard",
    code: `def read_dashboard(data: ServerDataSet):
    """Menampilkan dashboard utama."""
    clear_screen()
    print_banner()
    
    if not data:
        print(f"\\n{Colors.WARNING}Belum ada server yang aktif. Silakan deploy server baru.{Colors.ENDC}")
        return

    print_table_header()
    for s in data:
        # Warna Status
        status_display = f"{Colors.GREEN}● Aktif{Colors.ENDC}"
        if s['status'] != "Aktif":
            status_display = f"{Colors.FAIL}■ {s['status']}{Colors.ENDC}"
            
        print(f"{s['id']:<8} | {s['nama']:<15} | {s['lokasi']:<10} | {status_display:<19} | {draw_progress_bar(s['penggunaan_cpu'])} | {draw_progress_bar(s['penggunaan_memori'])} | {s['uptime']}s")
    
    print("-" * 105)`,
    description: "Menampilkan semua data server dalam bentuk tabel.\n\n💡 **Konsep Dasar:**\n- **f-string** (`f\"...\"`): Cara modern menyisipkan variabel ke dalam string.\n- **Formatting** (`:<15`): Memaksa teks rata kiri dengan lebar 15 karakter, membuat tabel terlihat rapi."
  },
  {
    type: 'code',
    title: "7. Fitur: Update Server",
    code: `def update_server(data: ServerDataSet) -> ServerDataSet:
    target = input(f"\\n{Colors.BLUE}Masukkan ID Server yang ingin dikonfigurasi: {Colors.ENDC}")
    for s in data:
        if s['id'] == target:
            print(f"Mengedit {s['nama']}... (Tekan Enter untuk skip)")
            nama = input(f"Nama baru [{s['nama']}]: ")
            status = input(f"Status (Aktif/Maintenance/Off) [{s['status']}]: ")
            
            if nama: s['nama'] = nama
            if status: s['status'] = status
            print(f"{Colors.GREEN}Konfigurasi diupdate.{Colors.ENDC}")
            return data
    print(f"{Colors.FAIL}ID tidak ditemukan.{Colors.ENDC}")
    time.sleep(1)
    return data`,
    description: "Mengedit data server yang sudah ada.\n\n💡 **Konsep Dasar:**\n- **`if` Statement**: Struktur kontrol percabangan. Kode hanya berjalan JIKA kondisi terpenuhi.\n- **Logika Boolean**: `if nama:` mengecek apakah variabel `nama` terisi. Jika kosong (user hanya tekan Enter), dianggap False dan dilewati."
  },
  {
    type: 'code',
    title: "8a. Fitur: Delete Server",
    code: `def delete_server(data: ServerDataSet) -> ServerDataSet:
    target = input(f"\\n{Colors.FAIL}Masukkan ID Server untuk TERMINASI: {Colors.ENDC}")
    initial_len = len(data)
    data = [s for s in data if s['id'] != target]
    if len(data) < initial_len:
        print(f"{Colors.WARNING}Server telah dihapus dari cluster.{Colors.ENDC}")
    else:
        print("Server tidak ditemukan.")
    time.sleep(1)
    return data`,
    description: "Menghapus server berdasarkan ID.\n\n💡 **Konsep Dasar:**\n- **List Comprehension**: `[s for s in data...]`. Teknik khas Python untuk membuat list baru secara ringkas dalam satu baris code. Di sini kita membuat list baru yang berisi *semua* server KECUALI yang ID-nya ingin dihapus."
  },
  {
    type: 'code',
    title: "8b. Fitur: Search Server",
    code: `def search_server(data: ServerDataSet):
    q = input(f"\\n{Colors.BLUE}🔍 Cari (Nama/Lokasi): {Colors.ENDC}").lower()
    found = [s for s in data if q in s['nama'].lower() or q in s['lokasi'].lower()]
    
    print(f"\\n{Colors.BOLD}--- HASIL PENCARIAN ---{Colors.ENDC}")
    for s in found:
         print(f"ID: {s['id']} | Nama: {s['nama']} | Lokasi: {s['lokasi']}")
    input("\\nTekan Enter untuk kembali...")`,
    description: "Mencari server berdasarkan kata kunci.\n\n💡 **Konsep Dasar:**\n- **Method `.lower()`**: Mengubah teks menjadi huruf kecil semua. Ini penting agar pencarian bersifat *case-insensitive* (tidak peduli huruf kapital atau kecil)."
  },
  {
    type: 'code',
    title: "9a. Fitur: Analitik Cluster",
    code: `def calculate_stats(data: ServerDataSet):
    if not data: return
    total_cpu = sum(s['penggunaan_cpu'] for s in data)
    avg_cpu = total_cpu / len(data)
    
    print(f"\\n{Colors.BOLD}--- 📊 ANALITIK CLUSTER ---{Colors.ENDC}")
    print(f"Total Server : {len(data)}")
    print(f"Rata-rata CPU: {avg_cpu:.2f}%")
    print(f"Total Uptime : {sum(s['uptime'] for s in data)} detik")
    
    if avg_cpu > 80:
        print(f"{Colors.FAIL}PERINGATAN: Cluster Overload! Tambahkan server baru.{Colors.ENDC}")
    else:
        print(f"{Colors.GREEN}Status Cluster: Sehat{Colors.ENDC}")
    input("\\nTekan Enter untuk kembali...")`,
    description: "Menghitung statistik rata-rata CPU.\n\n💡 **Konsep Dasar:**\n- **`sum()`**: Fungsi bawaan untuk menjumlahkan angka dalam list.\n- **`len()`**: Fungsi bawaan untuk menghitung *length* (panjang/jumlah item) dalam list."
  },
  {
    type: 'code',
    title: "9b. Fitur: Sortir Data",
    code: `def sort_servers(data: ServerDataSet) -> ServerDataSet:
    print("\\nUrutkan berdasarkan: [1] CPU Load  [2] Nama  [3] Uptime")
    c = input("Pilihan: ")
    if c == '1':
        data.sort(key=lambda x: x['penggunaan_cpu'], reverse=True)
    elif c == '2':
        data.sort(key=lambda x: x['nama'])
    elif c == '3':
        data.sort(key=lambda x: x['uptime'], reverse=True)
    return data`,
    description: "Mengurutkan data server.\n\n💡 **Konsep Dasar:**\n- **`lambda`**: Fungsi anonim (tanpa nama) yang hanya ditulis satu baris. `lambda x: x['nama']` artinya \"ambil nilai nama dari setiap item x untuk dijadikan patokan urutan\"."
  },
  {
    type: 'code',
    title: "10a. Main Loop (Setup & UI)",
    code: `# ==========================================
# 🚀 MAIN LOOP
# ==========================================

def main():
    data = load_data(DATA_FILE)
    
    while True:
        # 1. Update Simulasi
        data = simulate_activity(data)
        
        # 2. Render Tampilan
        read_dashboard(data)
        
        # 3. Tampilkan Menu
        print(f"\\n{Colors.BOLD}COMMAND CENTER:{Colors.ENDC}")
        print(f"[1] Deploy   [2] Config   [3] Terminasi")
        print(f"[4] Search   [5] Analitik [6] Sortir")
        print(f"[7] Save & Exit           [Enter] Refresh")
        
        choice = input(f"\\n{Colors.CYAN}root@cloud-manager:~$ {Colors.ENDC}")`,
    description: "Loop utama aplikasi.\n\n💡 **Konsep Dasar:**\n- **`while True`**: Membuat *Infinite Loop* (perulangan tak terbatas). Program akan terus berulang (Update -> Tampil -> Input) dan tidak akan berhenti sampai kita perintahkan secara eksplisit dengan `break`."
  },
  {
    type: 'code',
    title: "10b. Main Loop (Input Dispatch)",
    code: `        # ... lanjutan loop main() ...
        
        if choice == "1": data = create_server(data)
        elif choice == "2": data = update_server(data)
        elif choice == "3": data = delete_server(data)
        elif choice == "4": search_server(data)
        elif choice == "5": calculate_stats(data)
        elif choice == "6": data = sort_servers(data)
        elif choice == "7": 
            save_data(DATA_FILE, data)
            print("System shutdown.")
            break
        elif choice == "": pass 
        else:
            print("Unknown cmd.")
            time.sleep(0.5)

if __name__ == "__main__":
    main()`,
    description: "Mengatur respon terhadap input user.\n\n💡 **Konsep Dasar:**\n- **`elif`**: Singkatan dari *Else If*. Mengecek kondisi baru jika kondisi sebelumnya salah.\n- **`break`**: Perintah untuk menghentikan paksa perulangan (`while` loop).\n- **`pass`**: Perintah \"jangan lakukan apa-apa\". Digunakan saat user cuma tekan Enter."
  },
  {
    type: 'closing'
  }
];