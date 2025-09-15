import { useState, useEffect } from "react";
import styles from "./Clock.module.css";

export default function Clock() {
  const [horaAtual, setHoraAtual] = useState(new Date());

  useEffect(() => {
    const intervalo = setInterval(() => {
      setHoraAtual(new Date());
    }, 1000);

    return () => clearInterval(intervalo);
  }, []);

  return (
    <div className={styles.relogioContainer}>
      <h1>Componente React</h1>
      <p className={styles.hora}>
        {horaAtual.toLocaleTimeString("pt-BR", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })}
      </p>

      <p className={styles.data}>
        {horaAtual.toLocaleDateString("pt-BR", {
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric",
        })}
      </p>
    </div>
  );
}