/* Pergerakan JTMK telah berpindah ke https://pbuhub.com/pergerakanstaff/ (02/12/2026).
   Fail ini hanya untuk peranti yang masih menyimpan halaman lama: terus paparkan makluman pindah. */
location.replace(location.pathname.replace(/[^/]*$/, '') + '?pindah=' + Date.now());
