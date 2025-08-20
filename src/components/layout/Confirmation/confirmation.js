import React from 'react'
import { Button, Card, Header, Icon } from "semantic-ui-react";
import styles from "./confirmation.module.scss";

export function Confirmation({ resetForm }) {
  return (
    <Card fluid className={styles.confirmationCard}>
      <Card.Content textAlign="center">
        <Icon name="check circle" size="huge" className={styles.confirmationIcon} />
        <Header as="h2" className={styles.confirmationTitle}>
          ¡Información enviada con éxito!
        </Header>
        <p className={styles.confirmationText}>
          Un profesional de la salud revisará sus síntomas y se pondrá en contacto con usted.
        </p>
        <p className={styles.confirmationText}>
          Mientras tanto, beba líquidos y descanse.
        </p>
        <Button
          primary
          onClick={resetForm}
          className={styles.confirmationButton}
        >
          <Icon name="plus" /> Comenzar nuevo registro
        </Button>
      </Card.Content>
    </Card>
  );
}