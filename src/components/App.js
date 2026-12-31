import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateEmail, updateName } from "../redux/actions";
import "./../styles/App.css";

const App = () => {
  const name = useSelector((state) => state.name);
  const email = useSelector((state) => state.email);
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <div>
      {/* Do not remove the main div */}
      <main className="user-info-container">
        <h1>User Information</h1>
        <form className="user-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Name:</label>
            <input
              id="name"
              name="name"
              type="text"
              value={name}
              onChange={(e) => dispatch(updateName(e.target.value))}
              autoComplete="name"
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email:</label>
            <input
              id="email"
              name="email"
              type="email"
              value={email}
              onChange={(e) => dispatch(updateEmail(e.target.value))}
              autoComplete="email"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
            />
          </div>
        </form>
        <p className="store-label">Current values in store:</p>
        <div className="output">
          <p>Name - {name}</p>
          <p>Email - {email}</p>
        </div>
      </main>
    </div>
  );
};

export default App;
