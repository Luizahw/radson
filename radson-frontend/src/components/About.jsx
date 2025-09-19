const About = () => {
  return (
    <section id="sobre" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-radson-blue mb-12">Sobre a RADSON</h2>
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <img src="/assets/missao.webp" alt="Fachada da clínica RADSON" className="rounded-lg shadow-lg" />
          </div>
          <div className="md:w-1/2">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">Nossa Missão é Cuidar de Você</h3>
            <p className="text-gray-600 mb-4">
              Fundada com o objetivo de unir tecnologia de ponta e um atendimento humanizado, a RADSON é referência em diagnóstico por imagem na região. Nossa equipe está comprometida com a precisão, a segurança e o conforto de cada paciente.
            </p>
            <p className="text-gray-600">
              Investimos constantemente em equipamentos modernos e na capacitação do nosso corpo clínico para garantir resultados confiáveis que auxiliam no cuidado com a sua saúde.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
export default About;