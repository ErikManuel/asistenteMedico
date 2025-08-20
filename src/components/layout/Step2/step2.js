import React from 'react'
import { Button, Card, Header, TextArea, Form, Dropdown } from "semantic-ui-react";
import styles from "./step2.module.scss";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight,faArrowLeft,faNotesMedical } from '@fortawesome/free-solid-svg-icons';

const durationOptions = [
  { key: "hours", text: "Menos de 24 horas", value: "hours" },
  { key: "1-2", text: "1-2 días", value: "1-2" },
  { key: "3-5", text: "3-5 días", value: "3-5" },
  { key: "1-2-weeks", text: "1-2 semanas", value: "1-2-weeks" },
  { key: "more", text: "Más de 2 semanas", value: "more" },
];

export function Step2({ formData, setFormData, nextStep, prevStep }) {
  return (
    <Card fluid className={styles.step2Card}>
      <Card.Content>
        <Header as="h2" className={styles.cardHeader}>
          <FontAwesomeIcon icon={faNotesMedical } /> Información adicional
        </Header>
        <p>Por favor, proporcione más detalles sobre sus síntomas:</p>

        <Form>
          <Form.Field className={styles.formField}>
            <label>Describa sus síntomas con más detalle:</label>
            <TextArea
              className={styles.textareaCustom}
              value={formData.details}
              placeholder="Ejemplo: Dolor de cabeza pulsátil desde hace 2 días..."
              onChange={(e) => setFormData({ ...formData, details: e.target.value })}
            />
          </Form.Field>

          <Form.Field className={styles.formField}>
            <label>¿Cuánto tiempo lleva experimentando estos síntomas?</label>
            <Dropdown
              className={styles.dropdownCustom}
              placeholder="Seleccione duración"
              fluid
              selection
              options={durationOptions}
              value={formData.duration}
              onChange={(e, { value }) => setFormData({ ...formData, duration: value })}
            />
          </Form.Field>
        </Form>

        <div className={styles.buttonsContainer}>
          <Button secondary onClick={prevStep}>
            <FontAwesomeIcon icon={faArrowLeft } /> Anterior
          </Button>
          <Button
            primary
            onClick={() => {
              if (!formData.duration) {
                alert("Por favor, seleccione la duración de los síntomas");
                return;
              }
              nextStep();
            }}
          >
            Siguiente <FontAwesomeIcon icon={faArrowRight } />
          </Button>
        </div>
      </Card.Content>
    </Card>
  );
}