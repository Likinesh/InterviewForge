import "./AuthLoading.scss";

const AuthLoading = ({ label = "Please wait..." }) => {
  return (
    <main className="auth-page">
      <section className="auth-loading" aria-live="polite" aria-busy="true">
        <span className="auth-loading__spinner" aria-hidden="true" />
        <p>{label}</p>
      </section>
    </main>
  );
};

export default AuthLoading;
