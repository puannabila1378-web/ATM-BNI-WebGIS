export interface ATMFeature {
  type: "Feature";
  geometry: { type: "Point"; coordinates: [number, number] };
  properties: {
    no: string;
    nama_atm: string;
    alamat: string;
    kelurahan: string;
    kecamatan: string;
    tipe_lokasi: string;
    jam_operasional: string;
    kode_pos: string;
  };
}

export const ATM_FEATURES: ATMFeature[] = [
  { type: "Feature", geometry: { type: "Point", coordinates: [101.380313, 0.4767849925] }, properties: { no: "1", nama_atm: "ATM Universitas Riau", alamat: "Kampus Bina Widya Panam", kelurahan: "Simpang Baru", kecamatan: "Binawidya", tipe_lokasi: "Kampus", jam_operasional: "07.00 - 21.00 WIB", kode_pos: "28291" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.3767152, 0.4880268685] }, properties: { no: "2", nama_atm: "ATM BNI Kantor Pertanahan Kota Pekanbaru", alamat: "Jl. Naga Sakti No.01", kelurahan: "Simpang Baru", kecamatan: "Binawidya", tipe_lokasi: "Instansi Pemerintah", jam_operasional: "08.00 - 23.00 WIB", kode_pos: "28292" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.3729044, 0.4665939777] }, properties: { no: "3", nama_atm: "ATM BNI SPBU Pasar Baru Panam", alamat: "Jl. HR. Soebrantas No.Km 13.5", kelurahan: "Simpang Baru", kecamatan: "Binawidya", tipe_lokasi: "SPBU", jam_operasional: "24 Jam", kode_pos: "28293" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.3669799, 0.4673014732] }, properties: { no: "4", nama_atm: "ATM BNI Pesona Swalayan", alamat: "Jl. Garuda Sakti", kelurahan: "Simpang Baru", kecamatan: "Binawidya", tipe_lokasi: "Swalayan", jam_operasional: "10.00 - 22.00 WIB", kode_pos: "28293" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.3687966, 0.4648279334] }, properties: { no: "5", nama_atm: "ATM BNI Central Panam", alamat: "Jl. HR. Soebrantas", kelurahan: "Simpang Baru", kecamatan: "Binawidya", tipe_lokasi: "Kantor Cabang", jam_operasional: "06.00 - 23.00 WIB", kode_pos: "28293" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.3940106, 0.4696300045] }, properties: { no: "6", nama_atm: "ATM BNI SPBU SM AMIN", alamat: "JL. SM AMIN", kelurahan: "Simpang Baru", kecamatan: "Binawidya", tipe_lokasi: "SPBU", jam_operasional: "24 Jam", kode_pos: "28292" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.3953719, 0.4909159949] }, properties: { no: "7", nama_atm: "ATM BNI Ruko SM Amin", alamat: "Jl. SM AMIN", kelurahan: "Simpang Baru", kecamatan: "Binawidya", tipe_lokasi: "Ruko", jam_operasional: "24 Jam", kode_pos: "28292" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.3734834, 0.4647754466] }, properties: { no: "8", nama_atm: "ATM BNI SPBU Prima Putra", alamat: "Jl. HR. Soebrantas", kelurahan: "Simpang Baru", kecamatan: "Binawidya", tipe_lokasi: "SPBU", jam_operasional: "24 Jam", kode_pos: "28293" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.3931605, 0.4643194675] }, properties: { no: "9", nama_atm: "ATM BNI Banking Cafe", alamat: "Jl. HR. Soebrantas No.9", kelurahan: "Simpang Baru", kecamatan: "Binawidya", tipe_lokasi: "Ruko", jam_operasional: "08.00 - 22.00 WIB", kode_pos: "28293" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.4059229, 0.47990084] }, properties: { no: "10", nama_atm: "ATM Bank BNI Jumbo Mart Delima", alamat: "Jl. Delima No.11", kelurahan: "Delima", kecamatan: "Binawidya", tipe_lokasi: "Swalayan", jam_operasional: "06.00 - 23.00 WIB", kode_pos: "28292" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.4068392, 0.4813007841] }, properties: { no: "11", nama_atm: "ATM BNI SPBU Delima", alamat: "Jl. Srikandi, Delima, Tampan", kelurahan: "Delima", kecamatan: "Tampan", tipe_lokasi: "SPBU", jam_operasional: "06.00 - 23.00 WIB", kode_pos: "28292" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.3803459, 0.4641631324] }, properties: { no: "12", nama_atm: "ATM BNI Hotel Mona Plaza", alamat: "Jl. HR. Soebrantas", kelurahan: "Tuah Karya", kecamatan: "Tuah Madani", tipe_lokasi: "Hotel", jam_operasional: "24 Jam", kode_pos: "28285" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.3903259, 0.4641797383] }, properties: { no: "13", nama_atm: "ATM BNI Awal Bros Panam", alamat: "Jl. HR. Soebrantas", kelurahan: "Tuah Karya", kecamatan: "Tuah Madani", tipe_lokasi: "Rumah Sakit", jam_operasional: "24 Jam", kode_pos: "28293" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.4064107, 0.4634182342] }, properties: { no: "14", nama_atm: "ATM BNI SPBU Abdi Bina", alamat: "Jl. HR. Soebrantas", kelurahan: "Sidomulyo Barat", kecamatan: "Tuah Madani", tipe_lokasi: "SPBU", jam_operasional: "24 Jam", kode_pos: "28294" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.4019452, 0.4611688368] }, properties: { no: "15", nama_atm: "ATM BNI D' Seven", alamat: "Jl. Purwodadi", kelurahan: "Sidomulyo Barat", kecamatan: "Tuah Madani", tipe_lokasi: "Ruko", jam_operasional: "24 Jam", kode_pos: "28294" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.3700076, 0.4447661161] }, properties: { no: "16", nama_atm: "ATM BNI Hotel Madina", alamat: "Jl. Kubang Raya", kelurahan: "Tuah Karya", kecamatan: "Tuah Madani", tipe_lokasi: "Hotel", jam_operasional: "06.00 - 23.00 WIB", kode_pos: "28293" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.3926815, 0.4598502811] }, properties: { no: "17", nama_atm: "ATM BNI Swalayan Idaman", alamat: "Jl. Cipta Karya Blok. A No.1,2,3", kelurahan: "Tuah Karya", kecamatan: "Tuah Madani", tipe_lokasi: "Swalayan", jam_operasional: "07.00 - 23.00 WIB", kode_pos: "28293" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.4179467, 0.4483559686] }, properties: { no: "18", nama_atm: "ATM Bank BNI SPBU 14.282.663", alamat: "Jl. Soekarno - Hatta No.109", kelurahan: "Sidumulyo Baru", kecamatan: "Tuah Madani", tipe_lokasi: "SPBU", jam_operasional: "24 Jam", kode_pos: "28294" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.4477775, 0.5338413804] }, properties: { no: "19", nama_atm: "ATM BLG", alamat: "Jl. Jendral Sudirman No. 119 Pekanbaru", kelurahan: "Kota Tinggi", kecamatan: "Pekanbaru Kota", tipe_lokasi: "Kantor Cabang", jam_operasional: "08.00 - 15.00 WIB", kode_pos: "28155" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.4462145, 0.5126832401] }, properties: { no: "20", nama_atm: "ATM BNI Plaza Citra", alamat: "Jl. Pepaya No.78a", kelurahan: "Jadirejo", kecamatan: "Sukajadi", tipe_lokasi: "Mall", jam_operasional: "24 Jam", kode_pos: "2812" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.4554051, 0.5106498122] }, properties: { no: "21", nama_atm: "ATM BNI Kampus UNRI Gobah", alamat: "Jl. Pattimura", kelurahan: "Cinta Raja", kecamatan: "Sail", tipe_lokasi: "Kampus", jam_operasional: "24 Jam", kode_pos: "28127" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.4524384, 0.5054388927] }, properties: { no: "22", nama_atm: "ATM BNI Hotel Pangeran", alamat: "Jl. Jenderal Sudirman No.420 Pekanbaru", kelurahan: "Cinta Raja", kecamatan: "Sail", tipe_lokasi: "Hotel", jam_operasional: "24 Jam", kode_pos: "28126" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.4517063, 0.5062943383] }, properties: { no: "23", nama_atm: "ATM BNI KCP Tangkerang", alamat: "Jl. Jend. Sudirman No. 365 Pekanbaru", kelurahan: "Cinta Raja", kecamatan: "Sail", tipe_lokasi: "Kantor Cabang", jam_operasional: "24 Jam", kode_pos: "28128" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.4619642, 0.5252598529] }, properties: { no: "24", nama_atm: "ATM BNI Swalayan Daily Mart", alamat: "Jalan Hang Tuah No. 69 Pekanbaru", kelurahan: "Suka Mulia", kecamatan: "Sail", tipe_lokasi: "Swalayan", jam_operasional: "24 Jam", kode_pos: "28114" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.444474, 0.4334514644] }, properties: { no: "25", nama_atm: "ATM BNI SPBU Prasepta", alamat: "JL Kaharuddin Nasution No.Km. 11", kelurahan: "Perhentian Marpoyan", kecamatan: "Marpoyan Damai", tipe_lokasi: "SPBU", jam_operasional: "07.30 - 22.00 WIB", kode_pos: "28284" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.4490418, 0.4420438707] }, properties: { no: "26", nama_atm: "ATM BNI Planet Swalayan", alamat: "Jl Kaharudin Nasution Pekanbaru", kelurahan: "Simpang Tiga", kecamatan: "Bukit Raya", tipe_lokasi: "Swalayan", jam_operasional: "24 Jam", kode_pos: "28284" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.4503075, 0.4479260866] }, properties: { no: "28", nama_atm: "ATM BNI Marpoyan Kantor", alamat: "Jl Kaharudin Nasution Pekanbaru", kelurahan: "Simpang Tiga", kecamatan: "Bukit Raya", tipe_lokasi: "Kantor Cabang", jam_operasional: "24 Jam", kode_pos: "28284" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.4509269, 0.4463938827] }, properties: { no: "29", nama_atm: "ATM BNI Marpoyan Ruko", alamat: "Jl. Kaharuddin Nasution Pekanbaru", kelurahan: "Simpang Tiga", kecamatan: "Bukit Raya", tipe_lokasi: "Ruko", jam_operasional: "08.00 - 15.00 WIB", kode_pos: "28284" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.4681347, 0.4826623589] }, properties: { no: "30", nama_atm: "ATM BNI SPBU Rawa Mangun", alamat: "Jl. Rawamangun", kelurahan: "Tengkerang Labuai", kecamatan: "Bukit Raya", tipe_lokasi: "SPBU", jam_operasional: "24 Jam", kode_pos: "28125" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.455657, 0.5000556524] }, properties: { no: "31", nama_atm: "ATM BNI Imam Munandar", alamat: "Jl. Imam Munandar", kelurahan: "Tengkereng Selatan", kecamatan: "Bukit Raya", tipe_lokasi: "Ruko", jam_operasional: "24 Jam", kode_pos: "28128" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.4532824, 0.4776055801] }, properties: { no: "32", nama_atm: "ATM BNI SPBU Arifin Achmad", alamat: "Jl. Arifin Achmad", kelurahan: "Tangkerang Tengah", kecamatan: "Marpoyan Damai", tipe_lokasi: "SPBU", jam_operasional: "24 Jam", kode_pos: "28294" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.4551113, 0.4928032072] }, properties: { no: "33", nama_atm: "ATM BNI BPK RI Riau", alamat: "Jl. Jend. Sudirman", kelurahan: "Tengkerang", kecamatan: "Marpoyan Damai", tipe_lokasi: "Instansi Pemerintah", jam_operasional: "24 Jam", kode_pos: "28114" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.4378311, 0.4816425332] }, properties: { no: "34", nama_atm: "ATM BNI KK Arifin Ahmad", alamat: "Jl. Arifin Achmad", kelurahan: "Tengkerang Tengah", kecamatan: "Marpoyan Damai", tipe_lokasi: "Kantor Cabang", jam_operasional: "24 Jam", kode_pos: "28125" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.4507708, 0.4645215077] }, properties: { no: "35", nama_atm: "ATM BNI Bandara SSQ", alamat: "Jl. Bandara SSK II", kelurahan: "Simpang Tiga", kecamatan: "Marpoyan Damai", tipe_lokasi: "Bandara", jam_operasional: "24 Jam", kode_pos: "28114" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.460299, 0.4344911722] }, properties: { no: "36", nama_atm: "ATM BNI Pasir Putih", alamat: "Jl. Pasir Putih", kelurahan: "Pandau Jaya", kecamatan: "Siak Hulu", tipe_lokasi: "Ruko", jam_operasional: "24 Jam", kode_pos: "60253" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.4301675, 0.5358584398] }, properties: { no: "37", nama_atm: "ATM BNI Mall Ciputra", alamat: "Jl. Riau No. 151 Pekanbaru", kelurahan: "Kampung Baru", kecamatan: "Senapelan", tipe_lokasi: "Mall", jam_operasional: "10.00 - 22.00 WIB", kode_pos: "28112" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.4158811, 0.499911421] }, properties: { no: "38", nama_atm: "ATM BNI Mall SKA", alamat: "Jl. Soekarno-Hatta Pekanbaru", kelurahan: "Delima", kecamatan: "Tampan", tipe_lokasi: "Mall", jam_operasional: "10.00 - 22.00 WIB", kode_pos: "28124" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.4507708, 0.5297259022] }, properties: { no: "39", nama_atm: "BNI Griya", alamat: "Jl. Gatot Subroto No. 50 Pekanbaru", kelurahan: "Kota Tinggi", kecamatan: "Pekanbaru Kota", tipe_lokasi: "Gedung Kantor", jam_operasional: "08.00 - 15.00 WIB", kode_pos: "28155" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.4481036, 0.5312904005] }, properties: { no: "40", nama_atm: "ATM BNI Mall Pekanbaru", alamat: "Jl. Jendral Sudirman No 119 Pekanbaru", kelurahan: "Kota Tinggi", kecamatan: "Pekanbaru Kota", tipe_lokasi: "Mall", jam_operasional: "24 Jam", kode_pos: "28114" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.4472086, 0.5345452355] }, properties: { no: "41", nama_atm: "ATM BNI Pasar Buah", alamat: "Jl. Jenderal Sudirman No.94", kelurahan: "Sago", kecamatan: "Senapelan", tipe_lokasi: "Swalayan", jam_operasional: "08.00 - 21.00 WIB", kode_pos: "28151" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.4471959, 0.5283510221] }, properties: { no: "42", nama_atm: "ATM BNI Plaza Sukaramai", alamat: "Jl. Jenderal Sudirman", kelurahan: "Sukaramai", kecamatan: "Pekanbaru Kota", tipe_lokasi: "Mall", jam_operasional: "08.00 - 15.00 WIB", kode_pos: "28156" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.4478502, 0.5335861112] }, properties: { no: "43", nama_atm: "ATM BNI KCU Pekanbaru", alamat: "Jl. Jend. Sudirman No.61", kelurahan: "Rintis", kecamatan: "Lima Puluh", tipe_lokasi: "Kantor Cabang", jam_operasional: "24 Jam", kode_pos: "28155" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.4463095, 0.5174474951] }, properties: { no: "44", nama_atm: "ATM BNI Jl. Ahmad Yani", alamat: "Jl. Ahmad Yani Pekanbaru", kelurahan: "Jadirejo", kecamatan: "Sukajadi", tipe_lokasi: "Ruko", jam_operasional: "24 Jam", kode_pos: "28121" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.4353733, 0.5172988591] }, properties: { no: "45", nama_atm: "ATM BNI SPBU Simpang Tiga Sukajadi", alamat: "Jl. Kaharuddin Nasution", kelurahan: "Pulau Karam", kecamatan: "Sukajadi", tipe_lokasi: "SPBU", jam_operasional: "24 Jam", kode_pos: "28121" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.4354388, 0.527867032] }, properties: { no: "46", nama_atm: "ATM BNI KCP Sukajadi", alamat: "Jl. Nangka No.58", kelurahan: "Kampung Melayu", kecamatan: "Sukajadi", tipe_lokasi: "Kantor Cabang", jam_operasional: "24 Jam", kode_pos: "28123" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.4222625, 0.5073862818] }, properties: { no: "47", nama_atm: "ATM BNI SPBU Soekarno Hatta", alamat: "Jl. Soekarno - Hatta", kelurahan: "Delima", kecamatan: "Tampan", tipe_lokasi: "SPBU", jam_operasional: "24 Jam", kode_pos: "28294" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.3866091, 0.5014048843] }, properties: { no: "48", nama_atm: "ATM BNI SPBU Soekarno Hatta 2", alamat: "Jl. Soekarno - Hatta", kelurahan: "Delima", kecamatan: "Tampan", tipe_lokasi: "SPBU", jam_operasional: "24 Jam", kode_pos: "28293" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.4144847, 0.5108879044] }, properties: { no: "49", nama_atm: "ATM BNI UMRI", alamat: "Jl. Soekarno-Hatta", kelurahan: "Delima", kecamatan: "Tampan", tipe_lokasi: "Kampus", jam_operasional: "24 Jam", kode_pos: "28294" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.3858617, 0.510765278] }, properties: { no: "50", nama_atm: "ATM BNI UIN Suska Riau", alamat: "Jl. HR. Soebrantas Km. 15", kelurahan: "Simpang Baru", kecamatan: "Tampan", tipe_lokasi: "Kampus", jam_operasional: "24 Jam", kode_pos: "28293" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.4169178, 0.5341219065] }, properties: { no: "51", nama_atm: "ATM BNI SPBU Payung Sekaki", alamat: "Jl. Soekarno Hatta No.Km.5", kelurahan: "Labuh Baru Barat", kecamatan: "Payung Sekaki", tipe_lokasi: "SPBU", jam_operasional: "24 Jam", kode_pos: "28291" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.4224339, 0.5431640625] }, properties: { no: "52", nama_atm: "ATM BNI Living World", alamat: "Jl. Soekarno Hatta", kelurahan: "Labuh Baru Timur", kecamatan: "Payung Sekaki", tipe_lokasi: "Mall", jam_operasional: "10.00 - 22.00 WIB", kode_pos: "28291" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.3973999, 0.5338037132] }, properties: { no: "53", nama_atm: "ATM BNI Arengka", alamat: "Jl. Arengka", kelurahan: "Air Hitam", kecamatan: "Payung Sekaki", tipe_lokasi: "Ruko", jam_operasional: "24 Jam", kode_pos: "28292" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.4338684, 0.5384862593] }, properties: { no: "54", nama_atm: "ATM BNI SPBU Setia Budi", alamat: "Jl. Setia Budi", kelurahan: "Labuh Baru Timur", kecamatan: "Payung Sekaki", tipe_lokasi: "SPBU", jam_operasional: "24 Jam", kode_pos: "28291" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.4522156, 0.5228915962] }, properties: { no: "55", nama_atm: "ATM BNI RSUD Arifin Achmad", alamat: "Jalan Hangtuah No. 69 Pekanbaru", kelurahan: "Sumahilang", kecamatan: "Pekanbaru Kota", tipe_lokasi: "Rumah Sakit", jam_operasional: "24 Jam", kode_pos: "28156" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.4370556, 0.5257300838] }, properties: { no: "56", nama_atm: "ATM BNI RS Ibnu Shina", alamat: "Jl. Melati Pekanbaru", kelurahan: "Harjosari", kecamatan: "Sukajadi", tipe_lokasi: "Rumah Sakit", jam_operasional: "24 Jam", kode_pos: "28156" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.4595019, 0.5332220171] }, properties: { no: "57", nama_atm: "ATM BNI Arena Pool", alamat: "Jl. Kuantan V", kelurahan: "Sekip", kecamatan: "Lima Puluh", tipe_lokasi: "Lainnya", jam_operasional: "24 Jam", kode_pos: "28151" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.432983, 0.559329552] }, properties: { no: "58", nama_atm: "ATM BNI KCP Rumbai", alamat: "Jl. Yos Sudarso No.217", kelurahan: "Limbungan Baru", kecamatan: "Rumbai Pesisir", tipe_lokasi: "Kantor Cabang", jam_operasional: "24 Jam", kode_pos: "28266" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.4317461, 0.5355464567] }, properties: { no: "59", nama_atm: "ATM BNI KLN Jalan Riau", alamat: "Jl. Riau No.124", kelurahan: "Kampung Baru", kecamatan: "Senapelan", tipe_lokasi: "Ruko", jam_operasional: "24 Jam", kode_pos: "28142" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.422191, 0.5346909443] }, properties: { no: "60", nama_atm: "ATM BNI SPBU Jl. Riau", alamat: "Jl. Riau No.41a", kelurahan: "Air Hitam", kecamatan: "Payung Sekaki", tipe_lokasi: "SPBU", jam_operasional: "24 Jam", kode_pos: "28291" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.4247594, 0.5758307311] }, properties: { no: "61", nama_atm: "ATM BNI Unilak", alamat: "Jl. Datuk Raja Ali H", kelurahan: "Umban Sari", kecamatan: "Rumbai", tipe_lokasi: "Kampus", jam_operasional: "24 Jam", kode_pos: "28266" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.4498726, 0.5629339793] }, properties: { no: "62", nama_atm: "ATM BNI SPBU Sembilang", alamat: "Jl. Sembilang", kelurahan: "Limbungan", kecamatan: "Rumbai Pesisir", tipe_lokasi: "SPBU", jam_operasional: "24 Jam", kode_pos: "28266" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.4064107, 0.4634182342] }, properties: { no: "63", nama_atm: "ATM BNI SPBU Abdi Bina 2", alamat: "Jl. HR. Soebrantas", kelurahan: "Sidomulyo Barat", kecamatan: "Tampan", tipe_lokasi: "SPBU", jam_operasional: "24 Jam", kode_pos: "28294" } },
  { type: "Feature", geometry: { type: "Point", coordinates: [101.4172152, 0.4587361981] }, properties: { no: "64", nama_atm: "ATM Bank BNI SPBU Syamsul Anwar", alamat: "Jl. Soekarno-Hatta No.109", kelurahan: "Sidomuly Timur", kecamatan: "Marpoyan Damai", tipe_lokasi: "SPBU", jam_operasional: "24 Jam", kode_pos: "28299" } },
];

export const TIPE_CONFIG: Record<string, { color: string; icon: string; label: string }> = {
  "Kantor Cabang":     { color: "#003d79", icon: "🏦", label: "Kantor Cabang" },
  "Mall":              { color: "#7c3aed", icon: "🏬", label: "Mall" },
  "SPBU":              { color: "#ea580c", icon: "⛽", label: "SPBU" },
  "Hotel":             { color: "#0369a1", icon: "🏨", label: "Hotel" },
  "Kampus":            { color: "#16a34a", icon: "🎓", label: "Kampus" },
  "Rumah Sakit":       { color: "#dc2626", icon: "🏥", label: "Rumah Sakit" },
  "Instansi Pemerintah": { color: "#4f46e5", icon: "🏛️", label: "Instansi Pemerintah" },
  "Ruko":              { color: "#b45309", icon: "🏪", label: "Ruko" },
  "Swalayan":          { color: "#0d9488", icon: "🛒", label: "Swalayan" },
  "Swallayan":         { color: "#0d9488", icon: "🛒", label: "Swalayan" },
  "Bandara":           { color: "#6d28d9", icon: "✈️", label: "Bandara" },
  "Gedung Kantor":     { color: "#1d4ed8", icon: "🏢", label: "Gedung Kantor" },
  "Lainnya":           { color: "#6b7280", icon: "📍", label: "Lainnya" },
};

export function getTipeConfig(tipe: string) {
  return TIPE_CONFIG[tipe] ?? TIPE_CONFIG["Lainnya"];
}

export function haversineDistance(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
