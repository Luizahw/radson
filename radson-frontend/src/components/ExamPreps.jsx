import { useState } from 'react';

const preparations = {
  'Ressonância Magnética': 'Jejum de 4 horas. Retirar todos os objetos metálicos antes do exame. Informar sobre implantes ou próteses.',
  'Tomografia Computadorizada': 'Jejum de 6 horas se for com contraste. Beber bastante água no dia anterior. Trazer exames anteriores.',
  'Ultrassonografia': 'Preparo varia conforme o tipo (abdômen, pélvica, etc.). Para abdômen total, jejum de 8 horas e bexiga cheia.',
  'Mamografia Digital': 'Não usar desodorante, talco ou cremes na região das mamas e axilas no dia do exame.',
};

const ExamPreps = () => {
  const [selectedExam, setSelectedExam] = useState(Object.keys(preparations)[0]);

  return (
    <section id="preparos" className="py-20 bg-radson-light-gray">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-radson-blue mb-12">Preparo e Especificações de Exames</h2>
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8">
          <div className="mb-6">
            <label htmlFor="exam-select" className="block text-lg font-medium text-gray-700 mb-2">Selecione o exame para ver o preparo:</label>
            <select
              id="exam-select"
              value={selectedExam}
              onChange={(e) => setSelectedExam(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-radson-teal focus:border-radson-teal"
            >
              {Object.keys(preparations).map((exam) => (
                <option key={exam} value={exam}>{exam}</option>
              ))}
            </select>
          </div>
          <div>
            <h3 className="text-2xl font-semibold text-radson-blue mb-4">{selectedExam}</h3>
            <p className="text-gray-600 leading-relaxed">{preparations[selectedExam]}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExamPreps;