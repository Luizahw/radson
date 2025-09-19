// src/components/MedicalStaff.jsx

import { medicalStaff } from '../data/mockData';

// 1. Importe os componentes e os estilos do Swiper
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const MedicalStaff = () => {
  return (
    <section id="corpo-clinico" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-radson-dark">Corpo Clínico Qualificado</h2>
          <p className="text-radson-gray mt-2">Profissionais experientes e dedicados ao seu bem-estar.</p>
        </div>

        {/* 2. Adicione o componente Swiper */}
        <Swiper
          modules={[Navigation, Pagination]} // Módulos para setas de navegação e bolinhas
          spaceBetween={30} // Espaço entre os slides
          slidesPerView={1} // Quantos slides mostrar por padrão (mobile)
          navigation // Habilita as setas de navegação
          pagination={{ clickable: true }} // Habilita a paginação (bolinhas) e as torna clicáveis
          loop={true} // Permite que o slide volte ao início
          breakpoints={{
            // Configurações responsivas
            640: { // Em telas maiores que 640px (sm)
              slidesPerView: 2,
              spaceBetween: 20,
            },
            1024: { // Em telas maiores que 1024px (lg)
              slidesPerView: 3,
              spaceBetween: 30,
            },
          }}
          className="!pb-12" // Classe para dar espaço para a paginação abaixo
        >
          {medicalStaff.map((doctor) => (
            // 3. Cada card agora é um SwiperSlide
            <SwiperSlide key={doctor.id}>
              {/* O DESIGN DO SEU CARD PERMANECE EXATAMENTE O MESMO */}
              <div className="bg-white rounded-lg overflow-hidden shadow-xl border border-gray-200 text-center group h-full">
                <div className="relative">
                  <img src={doctor.image} alt={doctor.name} className="w-full h-72 object-cover object-top transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-70"></div>
                </div>
                <div className="p-6 relative -mt-16 bg-white z-10 mx-4 rounded-t-lg">
                  <h3 className="text-xl font-bold text-radson-dark">{doctor.name}</h3>
                  <p className="text-radson-red font-semibold">{doctor.specialty}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default MedicalStaff;