import Navbar from "../../components/molecule/navbar/navbar";
import NavbarDesktop from "../../components/molecule/navbar/navbardesktop";
import Footer from "../../components/molecule/footer/footer";
import bgRegister from "../../assets/bgregist.jpeg";

function Register() {
  return (
    <div className="relative flex min-h-screen overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-top blur-xs pointer-events-none"
        style={{ backgroundImage: `url(${bgRegister})` }}
      ></div>
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />
        <NavbarDesktop />
        <div className="flex flex-1 justify-center items-center px-4 mt-25 mb-20">
          <div className="flex w-full max-w-5xl rounded-2xl overflow-hidden shadow-2xl">
            <div className="hidden md:flex justify-center items-end h-full relative">
              <img src={bgRegister} alt="Gabung Kempo!" />
              <div className="absolute inset-0 bg-black/50"></div>
              <h2 className="absolute flex text-4xl font-bold justify-center items-center px-4 py-20 text-white">
                SIAP JADI BAGIAN DARI KAMI?
              </h2>
            </div>
            <div className="bg-linear-to-br from-white via-gray-100 to-gray-300 shadow-2xl w-full max-w-md md:max-w-lg overflow-hidden p-6">
              <div>
                <h2 className="text-black font-bold text-2xl mb-4">
                  Daftar Sekarang
                </h2>
                <form className="space-y-4 text-black">
                  <div className="flex flex-col">
                    <label className="text-sm font-medium text-black mb-1">
                      Nama Lengkap
                    </label>
                    <input
                      type="text"
                      placeholder="Nanang Kosim"
                      className="p-2 rounded-lg border border-gray-300 bg-white focus:placeholder-transparent focus:outline-none focus:ring-2 focus:ring-black/40"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="text-sm font-medium text-black mb-1">
                      NPM
                    </label>
                    <input
                      type="text"
                      placeholder="180410******"
                      className="p-2 rounded-lg border border-gray-300 bg-white focus:placeholder-transparent focus:outline-none focus:ring-2 focus:ring-black/40"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="text-sm font-medium text-black mb-1">
                      Fakultas/Jurusan
                    </label>
                    <input
                      type="text"
                      placeholder="FT/Sastra Mesin"
                      className="p-2 rounded-lg border border-gray-300 bg-white focus:placeholder-transparent focus:outline-none focus:ring-2 focus:ring-black/40"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="text-sm font-medium text-black mb-1">
                      Nomor HP
                    </label>
                    <input
                      type="text"
                      placeholder="08*********"
                      className="p-2 rounded-lg border border-gray-300 bg-white focus:placeholder-transparent focus:outline-none focus:ring-2 focus:ring-black/40"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="text-sm font-medium text-black mb-1">
                      Alasan kamu masuk kempyo unpyad
                    </label>
                    <input
                      type="text"
                      placeholder="Karena aku mau mukulin orang"
                      className="p-2 rounded-lg border border-gray-300 bg-white focus:placeholder-transparent focus:outline-none focus:ring-2 focus:ring-black/40"
                    />
                  </div>
                  <div>
                    <button className=" text-white font-bold rounded bg-linear-to-r from-red-500 to-red-900 px-2 py-1 hover:cursor-pointer">
                      Submit
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </div>
  );
}

export default Register;
