// src/components/Hero.jsx

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

import { heroBackgrounds } from '../data/mockData';

const Hero = () => {
  return (
    <section id="home" className="relative h-screen overflow-hidden"> {/* Adicione overflow-hidden aqui */}

      {/* CAMADA 1: SWIPER (Fundo completo) */}
      <Swiper
        modules={[Navigation, Pagination, Autoplay, EffectFade]}
        effect="fade"
        loop={true}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        // navigation
        pagination={{ clickable: true }}
        className="absolute inset-0 w-full h-full swiper-hero-bg" // swiper-hero-bg para estilos customizados
      >
        {heroBackgrounds.map((bg) => (
          <SwiperSlide key={bg.id} className="relative w-full h-full">
            <div
              className="absolute inset-0 w-full h-full bg-cover bg-center"
              style={{ backgroundImage: `url('${bg.src}')` }}
              aria-label={bg.alt}
            ></div>
            <div className="absolute inset-0 bg-black opacity-50"></div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* CAMADA 2: CONTEÚDO DE TEXTO (SOBREPOSTO e CENTRALIZADO) */}
      {/* Use flexbox para centralizar o conteúdo vertical e horizontalmente */}
      <div className="absolute inset-0 z-10 flex items-center justify-center px-6">
        <div className="flex flex-col items-center text-white text-center max-w-3xl"> {/* Centraliza e limita largura do conteúdo */}
          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-shadow-lg animate-fade-in-down">
            Diagnóstico por Imagem com Precisão e Cuidado
          </h1>
          <p className="text-lg md:text-xl mb-8 text-shadow-md animate-fade-in-up">
            Tecnologia avançada e uma equipe de especialistas dedicados à sua saúde.
          </p>
          <a
            href="#contato"
            className="bg-radson-red hover:bg-red-700 text-white font-bold py-3 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Agende seu Exame
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;