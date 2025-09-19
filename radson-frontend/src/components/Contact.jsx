import { Phone, Mail, MapPin } from 'lucide-react';

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulação de envio
    alert('Mensagem enviada com sucesso! (Simulação)');
    e.target.reset();
  };

  return (
    <section id="contato" className="py-20 bg-radson-light-gray">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-radson-blue mb-12">Contato e Agendamento</h2>
        <div className="flex flex-col md:flex-row gap-12 bg-white p-8 rounded-lg shadow-lg">
          <div className="md:w-1/2">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">Envie uma Mensagem</h3>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label htmlFor="name" className="block text-gray-700">Nome</label>
                <input type="text" id="name" className="w-full p-2 border border-gray-300 rounded-md" required />
              </div>
              <div className="mb-4">
                <label htmlFor="email" className="block text-gray-700">Email</label>
                <input type="email" id="email" className="w-full p-2 border border-gray-300 rounded-md" required />
              </div>
              <div className="mb-4">
                <label htmlFor="message" className="block text-gray-700">Mensagem</label>
                <textarea id="message" rows="4" className="w-full p-2 border border-gray-300 rounded-md" required></textarea>
              </div>
              <button type="submit" className="bg-radson-blue hover:bg-opacity-90 text-white font-bold py-3 px-6 rounded-md transition-colors duration-300">
                Enviar
              </button>
            </form>
          </div>
          <div className="md:w-1/2">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">Nossas Informações</h3>
            <ul className="space-y-4 text-gray-600">
              <li className="flex items-center">
                <MapPin className="text-radson-teal mr-3" />
                <span>Rua Exemplo, 123 - Santa Cruz do Sul, RS</span>
              </li>
              <li className="flex items-center">
                <Phone className="text-radson-teal mr-3" />
                <span>(51) 1234-5678 | (51) 98765-4321 (WhatsApp)</span>
              </li>
              <li className="flex items-center">
                <Mail className="text-radson-teal mr-3" />
                <span>contato@radson.com.br</span>
              </li>
            </ul>
            <div className="mt-8">
               {/* Aqui poderia ir um mapa do Google Maps */}
               <div className="bg-gray-200 h-64 rounded-md flex items-center justify-center">
                 <p className="text-gray-500">Mapa do Google aqui</p>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;