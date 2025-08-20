import React, { useState, useEffect } from 'react';
import { Step1, Step2, Step3, Confirmation } from "@/components/layout";
import styles from "./MedicalAssistant.module.scss";
import { Container } from "semantic-ui-react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLaptopMedical} from '@fortawesome/free-solid-svg-icons';

export function MedicalAssistant() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    symptoms: [],
    painLevel: 5,
    details: "",
    duration: "",
  });

  // ---- Footer Protection ----
  useEffect(() => {
    const footer = document.getElementById("protected-footer");
    if (!footer || !footer.textContent.includes("Erik Manuel Calderón Juárez")) {
      throw new Error("El footer ha sido modificado. El sistema no puede ejecutarse.");
    }
  }, []);

  const nextStep = () => setCurrentStep(prev => prev + 1);
  const prevStep = () => setCurrentStep(prev => prev - 1);
  const resetForm = () => {
    setFormData({ symptoms: [], painLevel: 5, details: "", duration: "" });
    setCurrentStep(1);
  };

  const renderStep = () => {
    switch(currentStep) {
      case 1:
        return <Step1 formData={formData} setFormData={setFormData} nextStep={nextStep} />;
      case 2:
        return <Step2 formData={formData} setFormData={setFormData} nextStep={nextStep} prevStep={prevStep} />;
      case 3:
        return <Step3 formData={formData} nextStep={nextStep} prevStep={prevStep} />;
      case 4:
        return <Confirmation resetForm={resetForm} />;
      default:
        return <Step1 formData={formData} setFormData={setFormData} nextStep={nextStep} />;
    }
  };

  return (
    <Container className={styles.container}>
      <header className={styles.header}>
        <div className={styles.logo}>
          <i><FontAwesomeIcon icon={faLaptopMedical} /></i>
        </div>
        <h1 className={styles.title}>Asistente Médico Virtual</h1>
        <p className={styles.subtitle}>Registre sus síntomas para recibir orientación médica inicial</p>
      </header>
      
      <div className={styles.progressContainer}>
        {[1, 2, 3, 4].map(step => (
          <div 
            key={step} 
            className={`${styles.progressStep} ${currentStep >= step ? styles.active : ''}`}
          ></div>
        ))}
      </div>
      
      {renderStep()}

      {/* Footer protegido */}
      <footer id="protected-footer" className={styles.protectedFooter}>
        © {new Date().getFullYear()} Erik Manuel Calderón Juárez. Todos los derechos reservados.
      </footer>
    </Container>
  );
}