import Navbar from "../../components/molecule/navbar/navbar";
import NavbarDesktop from "../../components/molecule/navbar/navbardesktop";
import Footer from "../../components/molecule/footer/footer";
import bgGallery from "../../assets/fotojuaraundip.jpeg";
import gallery1 from "../../assets/stockgallery1.jpeg";
import gallery2 from "../../assets/stockgallery2.jpeg";
import gallery3 from "../../assets/stockgallery3.jpeg";
import gallery4 from "../../assets/stockgallery4.jpeg";
import gallery5 from "../../assets/stockgallery5.jpeg";
import gallery6 from "../../assets/stockgallery6.jpeg";
import gallery7 from "../../assets/stockgallery7.jpeg";
import gallery8 from "../../assets/stockgallery8.jpeg";

function Gallery() {
  const images = [gallery1, gallery2, gallery3, gallery4, gallery5, gallery6, gallery7, gallery8];
  return (
    <>
      <Navbar />
      <NavbarDesktop />
      <div
        className="h-72 md:h-180 bg-cover bg-center relative flex items-center text-left pl-10 pb-5"
        style={{ backgroundImage: `url(${bgGallery})` }}
      >
        <div className="absolute inset-0 bg-linear-to-r from-black/70 to-black/70 md:bg-linear-to-r md:from-black/80 md:via-black/40 md:via-50% md:to-transparent"></div>
        <div className="z-10">
          <h1 className="text-3xl md:text-4xl md:pb-5">
            Galeri
          </h1>
          <h2 className="hidden md:flex text-6xl font-bold w-1/4">
            Ayo jadi bagian dari keseruan kami!
          </h2>
        </div>
      </div>
      <div className="md:hidden text-black p-3">
        <h1 className="font-bold text-lg pb-5">Ayo jadi bagian dari keseruan kami!</h1>
        <p className="pb-5">Mulai dari perlombaan, gotong royong, hingga jalan-jalan. Kalian dapat melihat berbagai aktivitas yang sudah kami lakukan.</p>
      </div>
      <section className="flex px-4 py-8 bg-linear-to-r from-red-500 to-red-900">
        <div className="columns-2 md:columns-3 gap-4 md:gap-10">
          {images.map((src, i) => (
            <img
              key={i}
              src={src}
              alt={`gallery ${i + 1}`}
              loading="lazy"
              className="mb-4 w-full break-inside-avoid rounded-xl object-cover"
            />
          ))}
        </div>
      </section>
      <Footer />
    </>
  );
}

export default Gallery;
