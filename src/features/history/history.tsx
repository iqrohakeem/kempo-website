import Navbar from "../../components/molecule/navbar/navbar";
import NavbarDesktop from "../../components/molecule/navbar/navbardesktop";
import Footer from "../../components/molecule/footer/footer";
import bgHistory from "../../assets/kemoplama.jpeg";

function History() {
  return (
    <>
      <Navbar />
      <NavbarDesktop />
      <div
        className="h-72 md:h-180 bg-cover bg-center relative flex items-center text-left pl-10 pb-5"
        style={{ backgroundImage: `url(${bgHistory})` }}
      >
        <div className="absolute inset-0 bg-linear-to-r from-black/70 to-black/70 md:bg-linear-to-r md:from-black/80 md:via-black/40 md:via-50% md:to-transparent"></div>
        <div className="z-10">
          <h1 className="text-3xl md:text-4xl md:pb-5">Sejarah</h1>
          <h2 className="hidden md:flex text-6xl font-bold w-1/4">
            Berdirinya sebuah UKM
          </h2>
        </div>
      </div>
      <div className="flex flex-col gap-5 p-10">
        <h1 className="text-black font-bold text-4xl">
            Tempat untuk berkembang
        </h1>
        <p className="text-black/80 text-2xl w-1/2">
            Berdiri sejak tahun 1973, Shorinji Kempo Unpad menjadi salah satu Unit Kemahasiswaan dengan prestasi yang terbanyak di Unpad. Kempo unpad berhasil memulangkan piala di ajang ajang bergengsi seperti, Pomnas dan PON. Sempat redup di awal tahun 2000-an, kempo unpad kembali ke masa kejayaan dibawah naungan senpai senpai berjasa seperti Sp Imam, Sp Jefry, Sp Habil, Sp Nafil, dan Sp Reki.
        </p>
      </div>
      <Footer />
    </>
  );
}

export default History;
