import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [page, setPage] = useState("login");
  const [user, setUser] = useState(null);
  const [view, setView] = useState("todo");
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [subscriptionEmail, setSubscriptionEmail] = useState("");
  const [selectedPlan, setSelectedPlan] = useState("basic");
  const [subscriptionMessage, setSubscriptionMessage] = useState("");
  const [copyMessage, setCopyMessage] = useState("");
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");

    if (savedTasks) {
      return JSON.parse(savedTasks);
    }

    return [];
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  function handleLogin(event) {
    event.preventDefault();
    if (loginEmail.trim() === "" || loginPassword.trim() === "") return;
    setUser({ email: loginEmail.trim() });
    setLoginEmail("");
    setLoginPassword("");
  }

  function handleSignup(event) {
    event.preventDefault();
    if (signupEmail.trim() === "" || signupPassword.trim() === "") return;
    setUser({ email: signupEmail.trim() });
    setPage("login");
    setSignupEmail("");
    setSignupPassword("");
  }

  function logout() {
    setUser(null);
    setPage("login");
    setView("todo");
  }

  function addTask() {
    if (task.trim() === "") return;

    setTasks([...tasks, { text: task, completed: false }]);
    setTask("");
  }

  function toggleTask(index) {
    const newTasks = [...tasks];
    newTasks[index].completed = !newTasks[index].completed;
    setTasks(newTasks);
  }

  function deleteTask(index) {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  }

  function clearAll() {
    setTasks([]);
  }

  function handleSubscribe(event) {
    event.preventDefault();
    if (subscriptionEmail.trim() === "") {
      setSubscriptionMessage("Please enter your email to subscribe.");
      return;
    }
    setSubscriptionMessage(`Subscribed ${subscriptionEmail} to the ${selectedPlan} plan!`);
    setSubscriptionEmail("");
  }

  function copyAccount() {
    const account = "8157546098";
    if (navigator && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(account)
        .then(() => {
          setCopyMessage("Account number copied");
          setTimeout(() => setCopyMessage(""), 2000);
        })
        .catch(() => setCopyMessage("Copy failed"));
    } else {
      // fallback for older browsers
      try {
        const ta = document.createElement("textarea");
        ta.value = account;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        setCopyMessage("Account number copied");
        setTimeout(() => setCopyMessage(""), 2000);
      } catch (e) {
        setCopyMessage("Copy failed");
      }
    }
  }

  return (
    <div className={darkMode ? "container dark" : "container light"}>
      <button className="theme-btn" onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>

      <h1>All Subscription App</h1>

      {!user ? (
        <div className="auth-box">
          <div className="auth-toggle">
            <button
              className={page === "login" ? "active" : ""}
              onClick={() => setPage("login")}
            >
              Login
            </button>
            <button
              className={page === "signup" ? "active" : ""}
              onClick={() => setPage("signup")}
            >
              Sign Up
            </button>
          </div>

          {page === "login" ? (
            <form className="auth-form" onSubmit={handleLogin}>
              <input
                type="email"
                placeholder="Email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
              />
              <input
                type="password"
                placeholder="Password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
              />
              <button type="submit">Login</button>
            </form>
          ) : (
            <form className="auth-form" onSubmit={handleSignup}>
              <input
                type="email"
                placeholder="Email"
                value={signupEmail}
                onChange={(e) => setSignupEmail(e.target.value)}
              />
              <input
                type="password"
                placeholder="Password"
                value={signupPassword}
                onChange={(e) => setSignupPassword(e.target.value)}
              />
              <button type="submit">Create Account</button>
            </form>
          )}
        </div>
      ) : (
        <>
          <div className="welcome-row">
            <p>Welcome, <strong>{user.email}</strong></p>
            <button className="logout-btn" onClick={logout}>
              Logout
            </button>
          </div>

          {view === "todo" ? (
            <>
              <div className="input-box">
                <input
                  type="text"
                  placeholder="Enter a task..."
                  value={task}
                  onChange={(e) => setTask(e.target.value)}
                />
                <button onClick={addTask}>Add</button>
              </div>

              <ul>
                {tasks.map((item, index) => (
                  <li key={index}>
                    <span
                      className={item.completed ? "completed" : ""}
                      onClick={() => toggleTask(index)}
                    >
                      {item.text}
                    </span>
                    <button className="delete-btn" onClick={() => deleteTask(index)}>
                      ❌
                    </button>
                  </li>
                ))}
              </ul>

              <div className="todo-actions">
                <button className="clear-btn" onClick={clearAll}>
                  Clear All
                </button>
                <button
                  className="subscription-nav-btn"
                  onClick={() => setView("subscription")}
                >
                  Subscription Center
                </button>
              </div>
            </>
          ) : view === "subscription" ? (
            <div className="subscription-box">
              <button className="section-back-btn" onClick={() => setView("todo")}>← Back to Tasks</button>
              <h2>Subscription Center</h2>
              <p>Choose a plan and stay updated with premium task features.</p>
              <form className="subscription-form" onSubmit={handleSubscribe}>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={subscriptionEmail}
                  onChange={(e) => setSubscriptionEmail(e.target.value)}
                />
                <div className="plan-options">
                  <label>
                    <input
                      type="radio"
                      name="plan"
                      value="basic"
                      checked={selectedPlan === "basic"}
                      onChange={(e) => setSelectedPlan(e.target.value)}
                    />
                    Basic
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="plan"
                      value="pro"
                      checked={selectedPlan === "pro"}
                      onChange={(e) => setSelectedPlan(e.target.value)}
                    />
                    Pro
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="plan"
                      value="premium"
                      checked={selectedPlan === "premium"}
                      onChange={(e) => setSelectedPlan(e.target.value)}
                    />
                    Premium
                  </label>
                </div>
                <button type="submit">Subscribe</button>
              </form>
              {subscriptionMessage && <p className="subscription-message">{subscriptionMessage}</p>}
              <div style={{marginTop: 12}}>
                <button className="bank-nav-btn" onClick={() => setView("bank")}>View Bank Details</button>
              </div>
            </div>
          ) : (
            <div className="bank-box">
              <button className="section-back-btn" onClick={() => setView("subscription")}>← Back to Subscription</button>
              <h2>Bank Details</h2>
              <div className="bank-details">
                <p>
                  <strong>Account:</strong> 8157546098
                  <button className="copy-btn" onClick={copyAccount}>Copy</button>
                </p>
                <p><strong>Provider:</strong> 0pay</p>
                <p><strong>Name:</strong> Babatunde Imam Abiola</p>
                {copyMessage && <div className="copy-msg">{copyMessage}</div>}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default App;