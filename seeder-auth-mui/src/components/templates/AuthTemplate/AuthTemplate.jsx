import AuthSidebar from "../../organisms/AuthSidebar/AuthSidebar";
import SignupForm from "../../organisms/SignupForm/SignupForm";

import "./AuthTemplate.css";

function AuthTemplate() {
  return (
    <main className="auth-template">
      <aside className="auth-template__sidebar">
        <AuthSidebar />
      </aside>

      <section className="auth-template__content">
        <SignupForm />
      </section>
    </main>
  );
}

export default AuthTemplate;