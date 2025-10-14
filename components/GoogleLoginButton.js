import { useState } from "react";
import { auth, provider } from "../firebase";
import { signInWithPopup, signOut } from "firebase/auth";

export default function GoogleLoginButton() {
  const [user, setUser] = useState(null);

  const handleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      setUser(result.user);
    } catch (error) {
      console.error(error);
      alert("로그인 실패: " + error.message);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setUser(null);
    } catch (error) {
      console.error(error);
      alert("로그아웃 실패: " + error.message);
    }
  };

  if (user) {
    return (
      <div style={{ textAlign: "center" }}>
        <p>안녕하세요, {user.displayName}님!</p>
        <img src={user.photoURL} alt="profile" width={80} style={{ borderRadius: "50%" }} />
        <br />
        <button onClick={handleLogout} style={{ marginTop: "10px" }}>로그아웃</button>
      </div>
    );
  }

  return (
    <button onClick={handleLogin}>
      Google 계정으로 로그인
    </button>
  );
}
