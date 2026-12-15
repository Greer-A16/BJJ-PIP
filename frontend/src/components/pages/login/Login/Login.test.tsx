import {vi, describe, beforeEach, it, expect} from "vitest"
import { MemoryRouter, Route, Routes } from "react-router-dom"
import Login from "./Login"
import {render, screen,} from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { LocationDisplay } from "../../../../test/LocationDisplay"

vi.mock("../../../services/authService", () => ({
    login: vi.fn(),
}))


function renderLogin() {
    return render(
        <MemoryRouter initialEntries={["/login"]}>
            <Routes>
                <Route path="login" element={ <Login />} />
                <Route path="/dashboard" element={<LocationDisplay />} />
                <Route path="/create-account" element={<LocationDisplay />} />
            </Routes>
        </MemoryRouter>
    )
}

describe("Login Component", () => {
    beforeEach(() => {
        vi.clearAllMocks();
        localStorage.clear();
    })

    it("renders the login page correctly", () => {
        renderLogin();

        expect(
            screen.getByRole("heading", {name: "Login"})
        ).toBeInTheDocument();

        expect(
            screen.getByRole("button", {name: "Login"})
        ).toBeInTheDocument();

        expect(
            screen.getByText("Don't have an account?")
        ).toBeInTheDocument();
    })

    it("displays the login input fields", () => {
        renderLogin();

        expect(
            screen.getByLabelText("Username")
        ).toBeInTheDocument();

        expect(
            screen.getByLabelText("Password")
        ).toBeInTheDocument();
    })

    // it("displays errors when fields are empty", async () => {
    //     const user = userEvent.setup();

    //     renderLogin();

    //     await user.click(
    //         screen.getByRole("button", {name: "Login"})
    //     );

    //     expect(
    //         await screen.findByText("Please enter your Username")
    //     ).toBeInTheDocument

    //     expect(
    //         await screen.findByText("Please enter your Password")
    //     ).toBeInTheDocument

    //     expect(login).not.toHaveBeenCalled();
    // })

    // it("logs in successfully and stores the authentication token", async () => {
    //     const user = userEvent.setup();

    //     vi.mocked(login).mockResolvedValue({
    //         token: "test-auth-token",
    //     });

    //     renderLogin();

    //     await user.type(
    //         screen.getByLabelText("Username"),
    //         "testuser"
    //     );

    //     await user.type(
    //         screen.getByLabelText("Password"),
    //         "password123"
    //     );

    //     await user.click(
    //         screen.getByRole("button", { name: "Login" })
    //     );

    //     await waitFor(() => {
    //         expect(login).toHaveBeenCalledWith({
    //             username: "testuser",
    //             password: "password123",
    //         });
    //     });

    //     await waitFor(() => {
    //         expect(localStorage.getItem("token")).toBe("test-auth-token");
    //     });
    // });

    // it("redirects the user to the dashboard after login", async () => {
    //     const user = userEvent.setup();

    //     vi.mocked(login).mockResolvedValue({
    //         token: "test-auth-token",
    //     });

    //     renderLogin();

    //     await user.type(
    //         screen.getByLabelText("Username"),
    //         "testuser"
    //     );

    //     await user.type(
    //         screen.getByLabelText("Password"),
    //         "password123"
    //     );

    //     await user.click(
    //         screen.getByRole("button", { name: "Login" })
    //     );

    //     expect(
    //         await screen.findByTestId("location")
    //     ).toHaveTextContent("/dashboard");
    // });

    // it("displays an error message when login fails", async () => {
    //     const user = userEvent.setup();

    //     vi.mocked(login).mockRejectedValue(
    //         new Error("Invalid username or password")
    //     );

    //     renderLogin();

    //     await user.type(
    //         screen.getByLabelText("Username"),
    //         "wronguser"
    //     );

    //     await user.type(
    //         screen.getByLabelText("Password"),
    //         "wrongpassword"
    //     );

    //     await user.click(
    //         screen.getByRole("button", { name: "Login" })
    //     );

    //     expect(
    //         await screen.findByText("Invalid username or password")
    //     ).toBeInTheDocument();

    //     expect(localStorage.getItem("token")).toBeNull();
    // });

    it("redirects the user to create account page when clicked", async () => {
        const user = userEvent.setup();

        renderLogin();

        await user.click(
            screen.getByRole("link", { name: "Create new account?" })
        );

        expect(
            await screen.findByTestId("location")
        ).toHaveTextContent("/create-account");
    });

})