    //  Kode ini memastikan seluruh isi halaman (HTML) sudah selesai dimuat sebelum JavaScript dijalankan. Jadi script tidak dijalankan sebelum elemen seperti tombol dan input siap digunakan.
    document.addEventListener('DOMContentLoaded', function() {
        
        /* display → Mengambil elemen input tempat menampilkan angka dan hasil kalkulasi 
        statusImage → Elemen gambar yang akan berubah sesuai status (normal, sukses, error).
        buttons → Mengambil semua tombol kalkulator untuk diberi klik.
        */
        const display = document.getElementById('display');
        const statusImage = document.getElementById('statusImage');
        const buttons = document.querySelectorAll('.btn-calc');

        /**
          Menentukan URL gambar yang akan ditampilkan pada statusImage:
          imgNormal = tampilan awal kalkulator.
          imgSuccess = muncul jika hasil perhitungan berhasil.
          imgError = muncul jika ada kesalahan perhitungan.
         */
        const imgNormal = 'https://placehold.co/400x100/374151/E5E7EB?text=Kalkulator';
        const imgSuccess = 'https://placehold.co/400x100/16A34A/FFFFFF?text=Sukses!';
        const imgError = 'https://placehold.co/400x100/DC2626/FFFFFF?text=Error!';

        /**
          Fungsi untuk mengubah gambar status kalkulator.
          Jika state === 'success' → tampilkan gambar sukses.
          Jika state === 'error' → tampilkan gambar error.
          Selain itu → tampilkan gambar normal.
         */
        function changeImage(state) {
            if (state === 'success') {
                statusImage.src = imgSuccess;
                statusImage.alt = "Perhitungan Sukses";
            } else if (state === 'error') {
                statusImage.src = imgError;
                statusImage.alt = "Error Perhitungan";
            } else {
                statusImage.src = imgNormal;
                statusImage.alt = "Status Kalkulator";
            }
        }

        /**
          Menghapus seluruh isi display (display.value = '') dan mengembalikan gambar ke keadaan normal dengan memanggil changeImage('normal')*/
        function clearDisplay() {
            display.value = '';
            changeImage('normal'); // Memanggil function untuk merubah gambar
        }

        /** 
          Menghapus satu karakter terakhir dari isi display menggunakan slice(0, -1).*/
        function deleteLastChar() {
            display.value = display.value.slice(0, -1);
        }

        /** 
          Menambahkan teks atau angka ke akhir display (misalnya saat tombol ditekan).*/
        function appendToDisplay(value) {
            display.value += value;
        }

        /**
          Melakukan proses perhitungan utama:
          Jika display kosong → tampilkan pesan “Kosong!”, ubah gambar jadi error, lalu hapus otomatis setelah 1,5 detik.
          Jika ada isi:
          Menggunakan eval() untuk menghitung ekspresi matematika.
          Sebelum dihitung, mengganti tanda % menjadi /100 agar bisa diproses sebagai persen.
          Jika hasil valid (isFinite(result)), tampilkan hasil dan ubah gambar ke sukses.
          Jika error (misal ekspresi salah), tampilkan “Error”, ubah gambar ke error, dan bersihkan tampilan setelah 1,5 detik.
         */
        function calculateResult() {

            if (display.value === '') {
                changeImage('error');
                display.value = 'Kosong!';
                setTimeout(clearDisplay, 1500);
                return;
            }

            try {
                let result = eval(display.value
                    .replace(/%/g, '/100') 
                ); 
                if (isFinite(result)) {
                    display.value = result;
                    changeImage('success'); 
                } else {
                    throw new Error("Hasil tidak valid");
                }

            } catch (error) {
                console.error("Error kalkulasi:", error);
                display.value = 'Error';
                changeImage('error');
                setTimeout(clearDisplay, 1500);
            }
        }


        /**Memberi event listener klik ke setiap tombol kalkulator.
          Saat tombol ditekan:
          Jika tombol C → panggil clearDisplay()
          Jika tombol DEL → hapus satu karakter terakhir
          Jika tombol = → hitung hasil (calculateResult())
          Jika tombol angka/operator → tambahkan ke display (appendToDisplay(value))
          Tapi jika sebelumnya gambar menunjukkan “sukses” atau “error”, display dibersihkan dulu.*/

        buttons.forEach(button => {
            button.addEventListener('click', () => {
                const value = button.getAttribute('data-value');
                switch(value) {
                    case 'C':
                        clearDisplay();
                        break;
                    case 'DEL':
                        deleteLastChar();
                        break;
                    case '=':
                        calculateResult();
                        break;
                    default:
                        if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                            clearDisplay();
                        }
                        appendToDisplay(value);
                        break;
                }
            });
        });

        /** Menangani input dari keyboard:
          Angka, titik, dan operator (+, -, *, /, %) → ditambahkan ke display.
          Enter atau = → jalankan perhitungan.
          Backspace → hapus karakter terakhir.
          Escape atau C → hapus semua isi display.
          e.preventDefault() mencegah browser melakukan aksi default (misalnya Enter mengirim form). */
        document.addEventListener('keydown', (e) => {
            const key = e.key;

            if (key >= '0' && key <= '9' || key === '.' || key === '+' || key === '-' || key === '*' || key === '/' || key === '%') {
                if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                    clearDisplay();
                }
                appendToDisplay(key);
                e.preventDefault();
            } else if (key === 'Enter' || key === '=') {
                calculateResult();
                e.preventDefault();
            } else if (key === 'Backspace') {
                deleteLastChar();
                e.preventDefault();
            } else if (key === 'Escape' || key.toLowerCase() === 'c') {
                clearDisplay();
                e.preventDefault();
            }
        });

    });