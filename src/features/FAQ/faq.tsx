import Navbar from "../../components/molecule/navbar/navbar";
import NavbarDesktop from "../../components/molecule/navbar/navbardesktop";
import bgFaq from "../../assets/bgfaq.jpg";

function FAQ() {
  return (
    <>
      <Navbar />
      <NavbarDesktop />
      <div
        className="h-72 md:h-180 bg-cover bg-center relative flex items-center text-left pl-10 pb-5"
        style={{ backgroundImage: `url(${bgFaq})` }}
      >
        <div className="absolute inset-0 bg-linear-to-r from-black/70 to-black/70 md:bg-linear-to-r md:from-black/80 md:via-black/40 md:via-50% md:to-transparent"></div>
        <div className="z-10">
          <h1 className="text-3xl md:text-4xl md:pb-5">FAQ</h1>
          <h2 className="hidden md:flex text-6xl font-bold w-1/4">
            Malu bertanya, sesat dijalan
          </h2>
        </div>
      </div>
      <div className="p-5 space-y-12 text-black md:w-1/2">
        <h1 className="text-3xl font-bold">Frequently Asked Questions</h1>
        <section id="gabung">
          <h2 className="text-lg font-bold">Bagaimana cara saya bergabung?</h2>
          <p className="mt-2">
            Untuk bergabung, Pramuda dapat mengklik tombol "Daftar Sekarang"
            yang ada di laman utama. Pramuda akan diarahkan untuk mengisi
            biodata, dan akan dihubungi oleh pihak pengurus untuk kelanjutannya.
          </p>
        </section>

        <section id="jadwal">
          <h2 className="text-lg font-bold">
            Kapan jadwal dan tempat latihan Kempo Unpad?
          </h2>
          <p className="mt-2">
            Latihan rutin Kempo didakan setiap hari Rabu dan Jumat di selasar
            GOR Jati Unpad. Kami juga mengadakan latihan fisik setiap hari
            minggu bagi yang berminat.
          </p>
        </section>

        <section id="biaya">
          <h2 className="font-bold text-lg">Apakah ada biaya pendaftaraan?</h2>
          <p className="mt-2">
            Ya, untuk mendaftar Pramuda harus membayarkan uang pendaftaraan
            sebesar "Rp. 50.000". Uang pendaftaraan ini akan digunakan untuk
            mendaftarkan keanggotaan anggota baru di database Kempo pusat.
          </p>
        </section>

        <section id="tingkatan">
          <h2 className="font-bold text-lg">
            Apakah Kempo memiliki tingkatan sabuk?
          </h2>
          <p className="mt-2">
            Ya, Shorinji Kempo adalah bela diri bertingkat. Setiap teknik
            diajarkan sesuai dengan tingkatan Kenshi (anggota Kempo), jika ingin
            mempelajari teknik tingkat tinggi maka Kenshi tersebut juga harus
            berada di tingkatan sabuk yang tinggi.
          </p>
        </section>

        <section id="seragam">
          <h2 className="text-lg font-bold">Apakah Kempo meiliki seragam?</h2>
          <p className="mt-2">
            Ya, Kempo memiliki seragam latihan berwarna putih yang bernama
            "Dogi", Kempo juga menggunakan sabuk yang bernama "Obi". Setiap
            sabuk memiliki warna sesuai tingkatannya, dari putih, kuning,
            jingga, hijau, biru, coklat, dan hitam.
          </p>
        </section>

        <section id="kejuaraan">
          <h2 className="text-lg font-bold">
            Apakah Kempo memiliki kejuaraan?
          </h2>
          <p className="mt-2">
            Ya, Shorinji Kempo memiliki kejuaraan dari mulai level daerah,
            nasional, hingga internasional. Ada tiga tipe pertandingan dalam
            kejuaraan, yaitu Embu, Tandoku, dan Randori. Embu dan Tandoku
            merupakan tipe pertandingan seni, dan Randori adalah Fighting.
          </p>
        </section>
      </div>
    </>
  );
}

export default FAQ;
