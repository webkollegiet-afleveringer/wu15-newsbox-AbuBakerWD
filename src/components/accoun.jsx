
import "./accoun.css";
import hero from "../assets/logo.png";

export default function LoginScreen({ onLogin }) {
  return (
    <div className="login-container">
      <div className="login-card">

        <div className="logo">
          <img src={hero} alt="Newsify Logo" />
        </div>

        <h1 className="title">Newsify</h1>

        <p className="greeting">
          Welcome! Let’s dive into your account!
        </p>

        <div className="actions">

          <button
            type="button"
            className="btn btn-outline"
            onClick={onLogin}
          >
            Continue with Facebook
          </button>

          <button
            type="button"
            className="btn btn-outline"
            onClick={onLogin}
          >
            Continue with Google
          </button>

        </div>

        <div className="divider">
          <span>or</span>
        </div>

        <button
          type="button"
          className="btn btn-primary"
          onClick={onLogin}
        >
          Sign in with password
        </button>

        <p className="signup">
          Don’t have an account? <span>Sign up</span>
        </p>

      </div>
    </div>
  );
}
