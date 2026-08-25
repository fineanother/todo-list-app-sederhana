let daftarTugas = JSON.parse(localStorage.getItem('daftarTugas')) || [];

document.addEventListener('DOMContentLoaded', renderTugas);

function simpanKeLocalStorage() {
    localStorage.setItem('daftarTugas', JSON.stringify(daftarTugas));
}

function tambahTugas() {
    const inputTugas = document.getElementById('input-tugas');
    const pilihanPrioritas = document.getElementById('pilihan-prioritas');

    const teksTugas = inputTugas.value.trim();
    const prioritas = pilihanPrioritas.value;

    if (teksTugas === '') return;

    const tugasBaru = {
        id: Date.now(),
        teks: teksTugas,
        prioritas: prioritas,
        selesai: false
    };

    daftarTugas.push(tugasBaru);
    simpanKeLocalStorage();
    renderTugas();

    inputTugas.value = '';
}

function toggleSelesai(id) {
    daftarTugas = daftarTugas.map(tugas => {
        if (tugas.id === id) {
            return { ...tugas, selesai: !tugas.selesai };
        }
        return tugas;
    });
    simpanKeLocalStorage();
    renderTugas();
}

function hapusTugas(id) {
    daftarTugas = daftarTugas.filter(tugas => tugas.id !== id);
    simpanKeLocalStorage();
    renderTugas();
}

function filterTugas() {
    const kataKunci = document.getElementById('input-cari').value.toLowerCase();
    renderTugas(kataKunci);
}

function renderTugas(kataKunci = '') {
    const wadah = document.getElementById('daftar-tugas');
    wadah.innerHTML = '';

    const tugasDifilter = daftarTugas.filter(tugas => 
        tugas.teks.toLowerCase().includes(kataKunci)
    );

    if (tugasDifilter.length === 0) {
        wadah.innerHTML = '<p style="text-align: center; color: #888;">Belum ada catatan.</p>';
        return;
    }

    tugasDifilter.forEach(tugas => {
        const div = document.createElement('div');
        div.className = `tugas-item ${tugas.selesai ? 'selesai' : ''}`;

        div.innerHTML = `
            <div>
                <span>${tugas.teks}</span>
                <span class="prioritas-tag ${tugas.prioritas}">${tugas.prioritas}</span>
            </div>
            <div class="aksi-btn">
                <button class="btn-selesai" onclick="toggleSelesai(${tugas.id})">
                    ${tugas.selesai ? 'Batal' : 'Selesai'}
                </button>
                <button class="btn-hapus" onclick="hapusTugas(${tugas.id})">Hapus</button>
            </div>
        `;

        wadah.appendChild(div);
    });
}

function hapusSemuaSelesai() {
    // Menyaring dan hanya menyisakan tugas yang belum selesai (selesai === false)
    daftarTugas = daftarTugas.filter(tugas => !tugas.selesai);
    simpanKeLocalStorage();
    renderTugas();
}