import React from 'react'
import { Button, Card, Header, Icon } from "semantic-ui-react";
import styles from "./step3.module.scss";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faClipboardCheck,faArrowLeft,faPaperPlane } from '@fortawesome/free-solid-svg-icons';

export function Step3({ formData, nextStep, prevStep }) {
  const symptomNames = {
    "dolor-cabeza": "Dolor de cabeza",
    fiebre: "Fiebre",
    tos: "Tos",
    "dolor-garganta": "Dolor de garganta",
    congestion: "Congestión nasal",
    fatiga: "Fatiga",
    nauseas: "Náuseas",
    mareos: "Mareos",
  };

  const getDurationText = (duration) => {
    const durations = {
      'hours': 'Menos de 24 horas',
      '1-2': '1-2 días',
      '3-5': '3-5 días',
      '1-2-weeks': '1-2 semanas',
      'more': 'Más de 2 semanas'
    };
    return durations[duration] || duration || 'No especificado';
  };

  return (
    <Card fluid className={styles.step3Card}>
      <Card.Content>
        <Header as="h2" className={styles.cardHeader}>
          <FontAwesomeIcon icon={faClipboardCheck } /> Revise su información
        </Header>
        <p>Por favor verifique que toda la información sea correcta:</p>

        <div className={styles.summary}>
          <div className={styles.summaryItem}>
            <strong>Síntomas:</strong>
            <span>{formData.symptoms.map((s) => symptomNames[s]).join(", ") || "Ninguno"}</span>
          </div>
          <div className={styles.summaryItem}>
            <strong>Intensidad del malestar:</strong>
            <span>{formData.painLevel}/10</span>
          </div>
          <div className={styles.summaryItem}>
            <strong>Duración:</strong>
            <span>{getDurationText(formData.duration)}</span>
          </div>
          <div className={styles.summaryItem}>
            <strong>Detalles:</strong>
            <span>{formData.details || "No proporcionado"}</span>
          </div>
        </div>

        <div className={styles.buttonsContainer}>
          <Button secondary onClick={prevStep}>
            <FontAwesomeIcon icon={faArrowLeft } /> Anterior
          </Button>
          <Button primary onClick={nextStep}>
           <FontAwesomeIcon icon={faPaperPlane } /> Enviar información
          </Button>
        </div>
      </Card.Content>
    </Card>
  );
}