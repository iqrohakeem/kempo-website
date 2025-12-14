import Navbar from "../../components/molecule/navbar/navbar";
import Footer from "../../components/molecule/footer/footer";
import FloatingMenu from "../../components/molecule/floating-menu/floating-menu";
import { Link } from "react-router-dom";
import bgMobile from "../../assets/undipfoto.jpeg";
import logoKemop from "../../assets/logokemop.png";
import {
  FaMagnifyingGlass,
  FaBook,
  FaCalendarDays,
  FaTrophy,
  FaPhotoFilm,
  FaDatabase,
} from "react-icons/fa6";
import {
  IoLocationSharp,
  IoLogoInstagram,
  IoLogoTiktok,
  IoLogoWhatsapp,
} from "react-icons/io5";
import { LuArrowLeft, LuArrowRight } from "react-icons/lu";
import { MdKeyboardArrowRight } from "react-icons/md";
import { useState } from "react";

function Home() {
  const menuItems = [
    { id: 1, icon: FaMagnifyingGlass, label: "Sejarah", link: "/history" },
    { id: 2, icon: FaBook, label: "Materi", link: "/material" },
    { id: 3, icon: FaCalendarDays, label: "Kegiatan", link: "/activity" },
    { id: 4, icon: FaTrophy, label: "Prestasi", link: "/achievements" },
    { id: 5, icon: FaPhotoFilm, label: "Galeri", link: "/gallery" },
    { id: 6, icon: FaDatabase, label: "Database", link: "/database" },
  ];
  const faqItems = [
    { label: "Bagaimana cara saya bergabung?", target: "bergabung" },
    { label: "Kapan jadwal latihan?", target: "jadwal" },
    { label: "Apakah ada biaya pendaftaran?", target: "biaya" },
    { label: "Apakah Kempo memiliki kejuaraan?", target: "kejuaraan" },
  ];
  const shuffleCards = [
    {
      title: "Disiplin & Kebugaran",
      text: "Latihan rutin dapat membantu kontrol fokus, emosi, dan keseimbangan antara tubuh dan pikiran.",
    },
    {
      title: "Persaudaraan & Kekeluargaan",
      text: "Bergabung berearti menjadi bagian dari keluarga besar Kempo Unpad yang saling mendukung baik didalam maupun diluar dojo.",
    },
    {
      title: "Prestasi & Pengalaman",
      text: "Dari kejuaraan hingga kegiatan sosial, Kempo memberi ruang untuk berkembang, berkompetesi, dan berkontribusi nyata.",
    },
  ];
  const contactItems = [
    { id: 7, icon: IoLocationSharp, label: "Lokasi", info: "UKM Barat" },
    { id: 8, icon: IoLogoInstagram, label: "Instagram", info: "@kempo_unpad" },
    { id: 9, icon: IoLogoTiktok, label: "TikTok", info: "kempounpad" },
    { id: 10, icon: IoLogoWhatsapp, label: "WhatsApp", info: "085628343481" },
  ];
  const [index, setIndex] = useState(0);

  return (
    <>
      <Navbar />
      <div
        className="flex h-96 bg-cover bg-center bg-no-repeat relative md:bg-red-600 md:mt-5 md:mx-5 md:rounded-2xl md:h-150"
        style={{ backgroundImage: `url(${bgMobile})` }}
      >
        <div className="absolute inset-0 bg-linear-to-r from-black/70 via-black/40 via-50% to-transparent md:rounded-2xl"></div>
        <FloatingMenu items={menuItems} />
        <div>
          <div className="hidden p-5 items-center gap-3 md:flex md:absolute ">
            <img src={logoKemop} alt="Logo Kempo" className="w-17 h-17" />
            <h1 className="text-white font-bold text-2xl">
              SHORINJI KEMPO UNPAD
            </h1>
          </div>
        </div>
        <div className="flex flex-col relative z-10 p-6 w-1/2 md:w-1/3 md:justify-center">
          <h2 className="font-bold font-sans text-white mb-4 md:text-4xl">
            BELAJAR BELA DIRI, BANGUN PERSAUDARAAN
          </h2>
          <p className="text-white mb-6 md:text-xl">
            Di Universitas Padjadjaran,{" "}
            <span className="font-bold">Shorinji Kempo</span> mengajarkan bela
            diri sekaligus nilai persaudaraan. Menjadikannya tempat yang tepat
            untuk berkembang bersama.
          </p>
          <div className="flex flex-row items-center text-red-800 transform hover:-translate-y-1 transition-all duration-200">
            <Link
              to="/register"
              className="bg-linear-to-r from-red-600 to-red-800 md:shadow-2xl md:hover:shadow-4xl text-white font-semibold text-xs md:text-xl px-2 md:p-4 pt-1 pb-1.5 rounded shadow hover:cursor-pointer"
            >
              GABUNG SEKARANG
            </Link>
            <MdKeyboardArrowRight className="w-10 md:w-15 h-10 md:h-15" />
          </div>
        </div>
      </div>
      <div className=" flex flex-col text-black text-base p-5 md:p-10">
        <h2 className="font-bold text-lg md:text-4xl">Tentang Kami</h2>
        <p className="pt-2 md:pt-5 md:text-xl md:w-1/2">
          UKM Shorinji Kempo Unpad adalah wadah bagi para mahasiswa yang
          tertarik untuk belajar beladiri. Kempo sendiri merupakan sebuah
          beladiri yang berasal dari Jepang yang memadukan pukulan, tendangan,
          tangkisan, kuncian, hingga bantingan.
        </p>
        <p className="hidden md:flex md:mt-2 md:text-xl md:w-1/2">
          Berdiri sejak 1973, UKM ini telah berprestasi di banyak ajang mulai
          dari Porda, Pomnas, PON, bahkan SEA Games. Shorinji Kempo juga banyak
          mengadakan event seperti Gashuku, training camp, dan bakti sosial.
        </p>
      </div>
      <div className=" flex flex-col md:hidden m-2.5 rounded-xl bg-linear-to-r from-red-500 to-red-900 md:bg-none">
        <h1 className="font-bold text-white md:text-red-600 p-4 md:p-10 md:text-4xl">
          MENU
        </h1>
        <div className="grid grid-cols-3 gap-y-6 md:gap-y-1.5 md:gap-x-1.5 px-2 items-stretch pb-3">
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            return (
              <div
                key={item.id}
                className="flex flex-col items-center gap-2 pb-3"
              >
                <Link
                  to={item.link}
                  className="w-10 h-10 md:w-full md:h-80 hover:cursor-pointer bg-white md:bg-linear-to-r from-red-500 to-red-900 rounded-lg hover:pointer flex items-center justify-center md:hover:from-red-600 md:hover:to-red-950 text-black md:text-white md:transform hover:-translate-y-1 md:transition-all duration-200"
                >
                  {IconComponent && (
                    <IconComponent className="w-5 md:w-15 h-5 md:h-15" />
                  )}
                </Link>
                <span className="text-white md:text-black md:font-semibold text-xs md:text-lg text-center">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
      <div className=" flex flex-col p-5 md:p-10 md:bg-linear-to-r md:from-red-500 md:to-red-900 md:rounded-2xl md:m-5">
        <h1 className="text-black md:text-white font-bold text-xl md:text-4xl">
          Eksplorasi
        </h1>
        <div className="md:flex flex-row items-center md:justify-between">
          <p className="hidden md:flex text-black md:text-white pt-10 w-1/3 text-lg pr-10">
            Temukan makna bergabung bersama Shorinji Kempo Universitas
            Padjadjaran. Lebih dari bela diri, ini tentang disiplin, ketenangan
            dan keluarga baru di kampus. <br />
            Padjadjaran tempat bernaung, Insan abdi masyarakat, padjadjaran goks
            banget pokoknya mah. Tulisan ini bakal panjang banget, tapi gue
            nulis nya sambil main em-el jadi rada bingung mau nulis apa? tapi
            harus nulis yang panjang
          </p>
          <div className="mt-10 flex items-center md:justify-center md:w-1/2 gap-4 md:h-80">
            <button
              className="text-black"
              onClick={() =>
                setIndex(
                  (index - 1 + shuffleCards.length) % shuffleCards.length
                )
              }
            >
              <LuArrowLeft className="md:text-white hover:cursor-pointer" />
            </button>
            <div className="rounded-xl m-3 md:h-80 bg-linear-to-r from-red-500 to-red-900 md:bg-linear-to-r md:from-white md:to-white md:text-black md:shadow-3xl pb-4 pt-2 pl-4 pr-4 overflow-hidden">
              <h2 className="text-lg font-bold pt-0 pb-2 md:text-2xl">
                {shuffleCards[index].title}
              </h2>
              <p className="md:text-xl md:pt-5">{shuffleCards[index].text}</p>
            </div>
            <button
              className="text-black"
              onClick={() => setIndex((index + 1) % shuffleCards.length)}
            >
              <LuArrowRight className="md:text-white hover:cursor-pointer" />
            </button>
          </div>
        </div>
      </div>
      <div className="flex flex-col text-black px-5 py-2 md:p-10">
        <h1 className="text-xl md:text-4xl font-bold">FAQ</h1>
        <div className="flex flex-col gap-3 mt-2 md:text-xl md:mt-10 md:w-1/2">
          {faqItems.map((item) => (
            <Link
              key={item.target}
              to={`/faq#${item.target}`}
              className="flex justify-between items-center border-b pb-1 text-black"
            >
              <span>{item.label}</span>
              <span>›</span>
            </Link>
          ))}
        </div>
      </div>
      <div className="flex flex-row justify-center md:justify-between items-center gap-10 mt-3 p-5">
        <div className="rounded-2xl p-4 text-black bg-linear-to-r from-white to-gray-400 shadow md:bg-none">
          <h2 className="font-bold md:text-xl">Kontak kami</h2>
          <h3 className="hidden md:flex text-lg">
            Hubungi kami, jika kamu ingin tahu lebih banyak tentang bela diri
            palin keren se-jagat raya ini!
          </h3>
          <div className="grid grid-rows-4 md:grid-cols-2 md:grid-rows-2 items-center gap-3 md:gap-x-8 md:gap-y-12 mb-2 mt-2 md:mt-6">
            {contactItems.map((item) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={item.id}
                  className="flex md:flex-col gap-3 md:gap-0 items-center"
                >
                  <p>
                    {IconComponent && (
                      <IconComponent className="md:w-15 md:h-15" />
                    )}
                  </p>
                  <span className="hidden md:flex font-bold">{item.label}</span>
                  <span>{item.info}</span>
                </div>
              );
            })}
          </div>
        </div>
        <div className="flex flex-col items-center md:mr-30">
          <img
            src={logoKemop}
            alt="Logo Kempo"
            className="w-30 h-30 md:w-70 md:h-70"
          />
          <p className="font-bold mt-2 text-sm text-center text-black">
            Shorinji Kempo Unpad
          </p>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Home;
