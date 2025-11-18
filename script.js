
    //  Kode ini memastikan skrip dijalankan setelah seluruh elemen halaman selesai dimuat.
    document.addEventListener('DOMContentLoaded', function() {
        
        //  Kode ini mengambil elemen tampilan, gambar status, dan semua tombol kalkulator untuk diproses dalam skrip.
        const display = document.getElementById('display');
        const statusImage = document.getElementById('statusImage');
        const buttons = document.querySelectorAll('.btn-calc');

        //  Kode ini menyimpan tiga URL gambar untuk digunakan sebagai status tampilan normal, sukses, dan error.
        const imgNormal  = 'https://placehold.co/400x100/FFCDEA/86469C?text=Kalkulator';
        const imgSuccess = 'https://placehold.co/400x100/BC7FCD/FB9AD1?text=Sukses!';
        const imgError   = 'https://placehold.co/400x100/86469C/BC7FCD?text=Error!';

        /**
          Fungsi ini mengubah gambar status sesuai kondisi sukses, error, atau kembali normal.
         */
        function changeImage(state) {
    if (state === 'success') {
      statusImage.src = imgSuccess;
      statusImage.alt = 'Perhitungan Sukses';
    } else if (state === 'error') {
      statusImage.src = imgError;
      statusImage.alt = 'Error Perhitungan';
    } else {
                //  Kode ini mengatur gambar kembali ke tampilan normal dengan sumber dan alt default.
 
                statusImage.src = imgNormal;
      statusImage.alt = 'Status Kalkulator';
            }
        }

        /**
          Fungsi ini menghapus isi tampilan kalkulator dan mengembalikan gambar ke kondisi normal. 
         */
        function clearDisplay() {
    display.value = '';
    changeImage('normal'); // Memanggil function untuk merubah gambar
        }

        /**
          Fungsi ini menghapus satu karakter terakhir dari tampilan kalkulator. 
         */
       function deleteLastChar() {
    display.value = display.value.slice(0, -1);
        }

        /**
          Fungsi ini menambahkan nilai tombol ke tampilan kalkulator. 
         */        
      function appendToDisplay(value) {
    display.value += value;
        }

        /**
          Fungsi ini menghitung hasil ekspresi yang ada di tampilan kalkulator. 
         */
        function calculateResult() {
            //  Kode ini memberi kondisi jika tampilan kosong, maka gambar berubah ke error dan teks display menjadi "Kosong!". 
            if (display.value === '') {
                changeImage('error');
                display.value = 'Kosong!';
                //  Kode ini menunggu 1.5 detik lalu mengosongkan tampilan dan keluar dari fungsi.
                setTimeout(clearDisplay, 1500);
                return;
            }

            try {
                //  Kode ini mengeksekusi ekspresi matematika yang ada di dalam display sebagai perhitungan. 
                let result = eval(display.value
                    .replace(/%/g, '/100') //  Kode ini mengubah setiap tanda persen menjadi pembagian 100 supaya perhitungan persen bisa berjalan. 
                ); 
                
                //  Kode ini mengecek apakah hasil perhitungan bernilai angka yang valid, lalu menampilkannya ke display jika valid. 
                if (isFinite(result)) {
                    display.value = result;
                    changeImage('success'); //  Kode ini mengubah gambar status menjadi kondisi sukses setelah perhitungan berhasil. 
                } else {
                    throw new Error("Hasil tidak valid");
                }

            } catch (error) {
                console.error("Error kalkulasi:", error);
                display.value = 'Error';
                changeImage('error'); // Kode ini menangkap kesalahan saat perhitungan, menampilkan tulisan "Error", dan mengganti gambar menjadi status error.
                setTimeout(clearDisplay, 1500);
            }
        }


        //  Kode ini menambahkan event klik ke setiap tombol dan mengambil nilai tombol dari atribut data-value. 
        buttons.forEach(button => {
            button.addEventListener('click', () => {
                const value = button.getAttribute('data-value');

                //  Kode ini memeriksa nilai tombol dan menjalankan aksi sesuai case yang cocok.
                switch(value) {
                    case 'C':
                        //  Kode ini memanggil fungsi clearDisplay untuk menghapus tampilan lalu menghentikan eksekusi case dengan break.
                        clearDisplay();
                        break;
                    case 'DEL':
                        //  Kode ini memanggil fungsi deleteLastChar saat tombol DEL ditekan lalu keluar dari blok switch.
                        deleteLastChar();
                        break;
                    case '=':
                        //  Kode ini memanggil fungsi calculateResult untuk menghitung ekspresi yang ada di display saat tombol "=" ditekan. 
                        calculateResult();
                        break;
                    default:
                        //  Kode ini mengecek apakah gambar sedang menunjukkan sukses atau error, jika iya tampilan dikosongkan dulu, lalu nilai tombol ditambahkan ke display. 
                        if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                            clearDisplay();
                        }
                        appendToDisplay(value);
                        break;
                }
            });
        });

        //  Kode ini memungkinkan kalkulator dikendalikan lewat keyboard, menangani input angka, operator, Enter, Backspace, dan Escape dengan aksi yang sesuai.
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