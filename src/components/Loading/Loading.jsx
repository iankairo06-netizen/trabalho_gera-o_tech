import styles from './Loading.module.css';

/** Indicador de carregamento acessível (role="status" é lido por leitores de tela). */
function Loading({ text = 'Carregando...' }) {
  return (
    <div className={styles.loading} role="status">
      <span className={styles.spinner} aria-hidden="true" />
      <span>{text}</span>
    </div>
  );
}

export default Loading;
