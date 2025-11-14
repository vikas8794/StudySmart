import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../services/Auth";

const Login = ({ setUser }) => {
  const handleLogin = () => {
    signInWithPopup(auth, provider)
      .then((result) => setUser(result.user))
      .catch((err) => console.error("Login Error", err));
  };

  return (
    <div className="text-center">
      <button className="btn btn-primary" onClick={handleLogin}>
        Login With Google
      </button>
    </div>
  );
};

export default Login;
