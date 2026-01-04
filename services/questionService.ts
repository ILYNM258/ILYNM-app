
import { QuestionDB, Question, Category, ReadingPassage } from '../types';
import { questionsData } from '../data/questions';

const db = questionsData;

const shuffle = <T>(array: T[]): T[] => [...array].sort(() => Math.random() - 0.5);

export const generateFullSimulacro = (): { questions: Question[], readingPassage?: ReadingPassage } => {
  // Proporciones solicitadas para el examen de 100 preguntas:
  // 30 Reading, 30 Logic, 20 General, 20 Socio
  
  // 1. Elegir 1 texto de lectura aleatorio
  const randomPassage = shuffle(db.reading_comprehension)[0];
  let readingQuestions: Question[] = [];
  if (randomPassage) {
    // Tomamos hasta 30 preguntas de este pasaje (en el demo hay 4, en el real habrá 30)
    readingQuestions = randomPassage.questions.slice(0, 30).map(q => ({ 
      ...q, 
      category: 'READING' as Category, 
      passageId: randomPassage.id 
    }));
  }

  // 2. Elegir hasta 30 de Razonamiento Lógico
  const logicQuestions = shuffle(db.logical_reasoning).slice(0, 30).map(q => ({ 
    ...q, 
    category: 'LOGIC' as Category 
  }));

  // 3. Elegir hasta 20 de Conocimientos Generales
  const generalQuestions = shuffle(db.general_knowledge).slice(0, 20).map(q => ({ 
    ...q, 
    category: 'GENERAL' as Category 
  }));

  // 4. Elegir hasta 20 de Socioemocionales
  const socioQuestions = shuffle(db.socio_emotional).slice(0, 20).map(q => ({ 
    ...q, 
    category: 'SOCIO_EMOTIONAL' as Category 
  }));

  // Combinamos todas las preguntas seleccionadas
  // Nota: En este demo sumarán menos de 100, pero la lógica está lista para cuando subas los 1000 items.
  return {
    questions: [...readingQuestions, ...logicQuestions, ...generalQuestions, ...socioQuestions],
    readingPassage: randomPassage
  };
};

export const getQuestionsByCategory = (category: Category): Question[] => {
  switch (category) {
    case 'LOGIC': return db.logical_reasoning;
    case 'GENERAL': return db.general_knowledge;
    case 'SOCIO_EMOTIONAL': return db.socio_emotional;
    default: return [];
  }
};

export const getReadingPassages = (): ReadingPassage[] => {
  return db.reading_comprehension;
};
