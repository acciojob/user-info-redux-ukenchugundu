import React from "react";
import { Provider } from "react-redux";
import { createStore } from "redux";
import { cleanup, fireEvent, render } from "@testing-library/react";
import App from "../components/App";
import { UPDATE_EMAIL, UPDATE_NAME, updateEmail, updateName } from "../redux/actions";
import userReducer, { initialState } from "../redux/reducer";
import store from "../redux/store";

afterEach(cleanup);

describe("Redux actions and reducer", () => {
  test("creates UPDATE_NAME and UPDATE_EMAIL actions", () => {
    expect(updateName("Thomas Edward Stark")).toEqual({
      type: UPDATE_NAME,
      payload: "Thomas Edward Stark",
    });
    expect(updateEmail("tonystark@starkindustries.com")).toEqual({
      type: UPDATE_EMAIL,
      payload: "tonystark@starkindustries.com",
    });
  });

  test("handles initial state and state updates in userReducer", () => {
    expect(userReducer(undefined, { type: "@@INIT" })).toEqual(initialState);

    const withName = userReducer(
      initialState,
      updateName("Thomas Edward Stark")
    );
    expect(withName).toEqual({
      name: "Thomas Edward Stark",
      email: "",
    });

    const withBoth = userReducer(
      withName,
      updateEmail("tonystark@starkindustries.com")
    );
    expect(withBoth).toEqual({
      name: "Thomas Edward Stark",
      email: "tonystark@starkindustries.com",
    });
  });

  test("configured store initializes and updates state", () => {
    expect(store.getState()).toEqual({ name: "", email: "" });
    store.dispatch(updateName("Pepper Potts"));
    store.dispatch(updateEmail("pepper@starkindustries.com"));
    expect(store.getState()).toEqual({
      name: "Pepper Potts",
      email: "pepper@starkindustries.com",
    });
    store.dispatch(updateName(""));
    store.dispatch(updateEmail(""));
  });
});

describe("App component", () => {
  const renderWithStore = () => {
    const testStore = createStore(userReducer);
    return render(
      <Provider store={testStore}>
        <App />
      </Provider>
    );
  };

  test("renders header and name/email inputs", () => {
    const { container } = renderWithStore();
    const heading = container.querySelector("h1");
    const nameInput = container.querySelector('input[type="text"]');
    const emailInput = container.querySelector('input[type="email"]');

    expect(heading).not.toBeNull();
    expect(heading.textContent).toBe("User Information");
    expect(nameInput).not.toBeNull();
    expect(emailInput).not.toBeNull();
  });

  test("updates name and email inputs and dynamically displays values in .output", () => {
    const { container } = renderWithStore();
    const nameInput = container.querySelector('input[type="text"]');
    const emailInput = container.querySelector('input[type="email"]');
    const output = container.querySelector(".output");

    expect(output).not.toBeNull();
    expect(output.textContent).toContain("Name - ");
    expect(output.textContent).toContain("Email - ");

    fireEvent.change(nameInput, {
      target: { value: "Thomas Edward Stark" },
    });
    fireEvent.change(emailInput, {
      target: { value: "tonystark@starkindustries.com" },
    });

    expect(nameInput.value).toBe("Thomas Edward Stark");
    expect(emailInput.value).toBe("tonystark@starkindustries.com");
    expect(output.textContent).toContain("Name - Thomas Edward Stark");
    expect(output.textContent).toContain(
      "Email - tonystark@starkindustries.com"
    );

    fireEvent.change(nameInput, { target: { value: "Tony Stark" } });
    expect(nameInput.value).toBe("Tony Stark");
    expect(output.textContent).toContain("Name - Tony Stark");
    expect(output.textContent).toContain(
      "Email - tonystark@starkindustries.com"
    );
  });
});
