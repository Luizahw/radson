// src/components/Services.jsx
import { services } from '../data/mockData';
import { Activity, Cpu, HeartPulse, Stethoscope } from 'lucide-react';

const iconMap = {
  activity: <Activity size={40} className="text-radson-red" />,
  cpu: <Cpu size={40} className="text-radson-red" />,
  'heart-pulse': <HeartPulse size={40} className="text-radson-red" />,
  // Adicionando um ícone genérico para outros exames
  stethoscope: <Stethoscope size={40} className="text-radson-red" />,
};

const Services = () => {
  return (
    <section id="servicos" className="py-20 bg-radson-light-gray">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-radson-dark">Nossos Exames e Serviços</h2>
          <p className="text-radson-gray mt-2 max-w-2xl mx-auto">Oferecemos uma gama completa de exames de imagem com tecnologia de ponta.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <div key={service.id} className="bg-white p-8 rounded-lg shadow-lg text-center flex flex-col items-center transform hover:-translate-y-2 transition-transform duration-300">
              <div className="mb-4 bg-red-100 p-4 rounded-full">
                {iconMap[service.icon] || iconMap['stethoscope']}
              </div>
              <h3 className="text-xl font-bold text-radson-dark mb-2">{service.name}</h3>
              <p className="text-radson-gray flex-grow">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;