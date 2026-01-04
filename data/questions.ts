
import { QuestionDB } from '../types';

export const questionsData: QuestionDB = {
  "reading_comprehension": [
    {
      "id": "rc_demo_1",
      "title": "El Lenguaje de las Abejas",
      "text": "Las abejas melíferas han desarrollado uno de los sistemas de comunicación más complejos del reino animal. A través de una serie de movimientos conocidos como la 'danza del waggle', una abeja exploradora puede informar a sus compañeras sobre la ubicación exacta de una fuente de alimento. La dirección del movimiento en relación con el sol indica la dirección, mientras que la duración del meneo señala la distancia. Este sistema permite que la colmena sea extremadamente eficiente en la recolección de néctar, optimizando la energía del grupo.\n\nSin embargo, estudios recientes sugieren que el uso de pesticidas neonicotinoides interfiere con esta capacidad de comunicación, provocando que las abejas pierdan el sentido de la orientación y, en última instancia, debilitando la supervivencia de la colonia completa.",
      "questions": [
        {
          "id": "q1",
          "category": "READING",
          "question": "¿Cuál es la función principal de la 'danza del waggle'?",
          "options": [
            "Defender la colmena de depredadores",
            "Informar la ubicación de alimento",
            "Elegir a una nueva reina",
            "Calentar el interior del panal"
          ],
          "correctAnswer": 1,
          "explanation": "El texto indica explícitamente que la danza sirve para informar sobre la ubicación exacta de una fuente de alimento."
        },
        {
          "id": "q2",
          "category": "READING",
          "question": "Según el texto, ¿qué factor indica la distancia hacia el alimento?",
          "options": [
            "El color de la abeja",
            "La relación con el sol",
            "La duración del meneo",
            "La intensidad del zumbido"
          ],
          "correctAnswer": 2,
          "explanation": "El autor menciona que 'la duración del meneo señala la distancia'."
        },
        {
          "id": "q3",
          "category": "READING",
          "question": "¿Qué efecto tienen los neonicotinoides en las abejas?",
          "options": [
            "Aumentan la producción de miel",
            "Mejoran su visión nocturna",
            "Interfieren con su comunicación y orientación",
            "Las hacen más agresivas"
          ],
          "correctAnswer": 2,
          "explanation": "El texto señala que estos pesticidas interfieren con la capacidad de comunicación y provocan pérdida de orientación."
        },
        {
          "id": "q4",
          "category": "READING",
          "question": "¿Cuál es el tono predominante del segundo párrafo?",
          "options": [
            "Optimista y alegre",
            "Crítico y preocupado",
            "Indiferente y neutral",
            "Humorístico"
          ],
          "correctAnswer": 1,
          "explanation": "El segundo párrafo trata sobre una amenaza (pesticidas) y el debilitamiento de las colonias, lo que refleja una preocupación científica."
        }
      ]
    },
    {
      "id": "rc_demo_2",
      "title": "El Telescopio Espacial James Webb",
      "text": "El Telescopio Espacial James Webb (JWST) es el observatorio de ciencia espacial más potente jamás construido. Lanzado en diciembre de 2021, su misión principal es observar las primeras estrellas y galaxias que se formaron tras el Big Bang. A diferencia del Hubble, que observa principalmente luz visible, el Webb se especializa en el espectro infrarrojo. Esta característica es crucial, ya que permite al telescopio ver a través de densas nubes de polvo cósmico que suelen ocultar el nacimiento de nuevas estrellas.\n\nUbicado a 1.5 millones de kilómetros de la Tierra, en el punto de Lagrange L2, el Webb debe mantenerse a temperaturas extremadamente bajas (por debajo de los -220°C) para detectar las débiles señales de calor de objetos a miles de millones de años luz. Para lograrlo, utiliza un enorme parasol del tamaño de una cancha de tenis que lo protege de la radiación proveniente del Sol, la Tierra y la Luna.",
      "questions": [
        {
          "id": "q5",
          "category": "READING",
          "question": "¿Cuál es la principal especialización del telescopio Webb en comparación con el Hubble?",
          "options": [
            "Observación de rayos X",
            "Detección de ondas de radio",
            "Especialización en el espectro infrarrojo",
            "Medición de campos magnéticos"
          ],
          "correctAnswer": 2,
          "explanation": "El texto menciona que 'a diferencia del Hubble... el Webb se especializa en el espectro infrarrojo'."
        },
        {
          "id": "q6",
          "category": "READING",
          "question": "¿Por qué es ventajosa la capacidad infrarroja para la observación estelar?",
          "options": [
            "Permite ver a través del polvo cósmico",
            "Aumenta el tamaño de las galaxias",
            "Reduce la distorsión de la luz solar",
            "Hace que las estrellas brillen más"
          ],
          "correctAnswer": 0,
          "explanation": "La visión infrarroja permite 'ver a través de densas nubes de polvo cósmico' que bloquean la luz visible."
        },
        {
          "id": "q7",
          "category": "READING",
          "question": "¿Cuál es la función del enorme parasol mencionado?",
          "options": [
            "Captar la energía del sol para funcionar",
            "Proteger al telescopio de la radiación solar y terrestre",
            "Reflejar la luz hacia los espejos principales",
            "Enviar señales de datos a la Tierra"
          ],
          "correctAnswer": 1,
          "explanation": "El parasol protege al telescopio de la radiación para que este pueda mantenerse a temperaturas extremadamente bajas."
        },
        {
          "id": "q8",
          "category": "READING",
          "question": "¿En qué lugar del espacio se encuentra el JWST?",
          "options": [
            "En la órbita baja terrestre",
            "En la superficie de la Luna",
            "En el punto de Lagrange L2",
            "Orbitando el planeta Marte"
          ],
          "correctAnswer": 2,
          "explanation": "El texto sitúa al telescopio a 1.5 millones de kilómetros, específicamente en el 'punto de Lagrange L2'."
        }
      ]
    }
  ],
  "logical_reasoning": [
    {
      "id": "lr_1",
      "category": "LOGIC",
      "question": "Si hoy es martes, ¿qué día será el ayer del pasado mañana de hace tres días?",
      "options": ["Sábado", "Domingo", "Lunes", "Viernes"],
      "correctAnswer": 1,
      "explanation": "Hoy=Martes. Hace 3 días=Sábado. Pasado mañana de ese Sábado=Lunes. El ayer de ese Lunes=Domingo."
    },
    {
      "id": "lr_2",
      "category": "LOGIC",
      "question": "Seis personas están sentadas en círculo. A está frente a B. C está a la derecha de A. D está frente a C. E está entre B y D. ¿Quién está entre A y B por el lado izquierdo?",
      "options": ["C", "D", "E", "F (la sexta persona)"],
      "correctAnswer": 3,
      "explanation": "Siguiendo la disposición circular, F es el único espacio libre entre A y B opuesto a C."
    }
  ],
  "general_knowledge": [
    {
      "id": "gk_1",
      "category": "GENERAL",
      "question": "¿Cuál de estos elementos químicos tiene el símbolo 'Au'?",
      "options": ["Plata", "Cobre", "Oro", "Aluminio"],
      "correctAnswer": 2,
      "explanation": "El símbolo 'Au' proviene del latín 'aurum', que significa oro."
    },
    {
      "id": "gk_2",
      "category": "GENERAL",
      "question": "¿En qué año cayó el Muro de Berlín?",
      "options": ["1985", "1989", "1991", "1975"],
      "correctAnswer": 1,
      "explanation": "El Muro de Berlín cayó el 9 de noviembre de 1989."
    }
  ],
  "socio_emotional": [
    {
      "id": "se_1",
      "category": "SOCIO_EMOTIONAL",
      "question": "Durante una reunión de equipo, un colega interrumpe constantemente. ¿Cuál es la respuesta más asertiva?",
      "options": [
        "Interrumpirlo a él",
        "Quedarse en silencio",
        "Decirle amablemente: 'Me gustaría terminar mi idea, ¿podrías esperar?'",
        "Gritar"
      ],
      "correctAnswer": 2,
      "explanation": "La asertividad implica respeto por uno mismo y por los demás."
    },
    {
      "id": "se_2",
      "category": "SOCIO_EMOTIONAL",
      "question": "¿Qué técnica es más efectiva para reducir el estrés antes de un examen?",
      "options": [
        "Tomar mucho café",
        "Respiración profunda",
        "Repasar 10 min antes",
        "No dormir"
      ],
      "correctAnswer": 1,
      "explanation": "La respiración profunda activa el sistema de relajación del cuerpo."
    }
  ]
};
