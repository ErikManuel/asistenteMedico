import React from 'react'
import { Button, Card, Grid, Header } from "semantic-ui-react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeartbeat, faMedkit, faTemperatureHigh, faLungs,faMicrophoneSlash,faWind,
  faBed,faStethoscope,faSyncAlt,faArrowRight,faEye} from '@fortawesome/free-solid-svg-icons';
import styles from "./step1.module.scss";

const symptomsList = [
  { key: "dolor-cabeza", label: "Dolor de cabeza", icon: faMedkit },
  { key: "fiebre", label: "Fiebre", icon: faTemperatureHigh },
  { key: "tos", label: "Tos", icon: faLungs },
  { key: "dolor-garganta", label: "Dolor de garganta", icon: faMicrophoneSlash },
  { key: "congestion", label: "Congestión nasal", icon: faWind },
  { key: "fatiga", label: "Fatiga", icon: faBed },
  { key: "nauseas", label: "Náuseas", icon: faStethoscope },
  { key: "mareos", label: "Mareos", icon: faSyncAlt },
  { key: "vista", label: "Vista borrosa", icon: faEye },
];

export function Step1({ formData, setFormData, nextStep }) {
  const toggleSymptom = (key) => {
    const exists = formData.symptoms.includes(key);
    const updated = exists
      ? formData.symptoms.filter((s) => s !== key)
      : [...formData.symptoms, key];
    setFormData({ ...formData, symptoms: updated });
  };

  const setPainLevel = (level) => {
    setFormData({ ...formData, painLevel: level });
  };

  return (
    <Card fluid className={styles.step1Card}>
      <Card.Content>
        <Header as="h2" className={styles.cardHeader}>
          <FontAwesomeIcon icon={faHeartbeat} /> Seleccione sus síntomas
        </Header>
        <p>Marque todos los síntomas que está experimentando actualmente:</p>

        <Grid doubling columns={4} className={styles.symptomGrid}>
          {symptomsList.map((sym) => (
            <Grid.Column key={sym.key}>
              <div
                className={`${styles.symptomItem} ${
                  formData.symptoms.includes(sym.key) ? styles.selected : ""
                }`}
                onClick={() => toggleSymptom(sym.key)}
              >
                <FontAwesomeIcon icon={sym.icon} size="2x" className={styles.symptomIcon} />
                <span className={styles.symptomName}>{sym.label}</span>
              </div>
            </Grid.Column>
          ))}
        </Grid>

        <div className={styles.painScaleContainer}>
          <div className={styles.scaleHeader}>
            <span>Intensidad del malestar general</span>
            <span>{formData.painLevel}/10</span>
          </div>
          
          <div className={styles.painScale}>
            {[...Array(10)].map((_, i) => (
              <div
                key={i + 1}
                className={`${styles.painLevel} ${
                  formData.painLevel === i + 1 ? styles.selected : ""
                }`}
                onClick={() => setPainLevel(i + 1)}
              >
                {i + 1}
              </div>
            ))}
          </div>
          
          <div className={styles.scaleLabels}>
            <span>Leve</span>
            <span>Moderado</span>
            <span>Severo</span>
          </div>
        </div>

        <div className={styles.formFooter}>
          <Button
            primary
            onClick={() => {
              if (formData.symptoms.length === 0) {
                alert("Por favor, seleccione al menos un síntoma");
                return;
              }
              nextStep();
            }}
          >
            Siguiente <FontAwesomeIcon icon={faArrowRight} />
          </Button>
        </div>
      </Card.Content>
    </Card>
  );
}