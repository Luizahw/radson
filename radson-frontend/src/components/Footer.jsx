// src/components/Footer.jsx

const Footer = () => {
  return (
    <footer className="bg-radson-red text-white py-10">
      <div className="container mx-auto text-center px-6">
        <h3 className="text-2xl font-bold">RADSON</h3>
        <p className="mb-4">Diagnóstico por Imagem</p>
        <p>&copy; {new Date().getFullYear()} Todos os direitos reservados.</p>
      </div>
    </footer>
  );
};

export default Footer;