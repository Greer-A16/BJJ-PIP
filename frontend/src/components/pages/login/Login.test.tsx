import {vi, describe, beforeEach, it, expect} from "vitest"
// import { login } from "../../../services/authService"
import { MemoryRouter, Route, Routes } from "react-router-dom"
import Login from "./Login"
import {render, screen} from "@testing-library/react"

vi.mock("../../../services/authService", () => ({
    login: vi.fn(),
}))

// function LocationDisplay() {
//     const location = useLocation();
//     return <div data-testid="location">{location.pathname}</div>
// }

function renderLogin() {
    return render(
        <MemoryRouter initialEntries={["/login"]}>
            <Routes>
                <Route path="login" element={ <Login />} />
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
    })
})