import {vi, describe, beforeEach, it, expect} from "vitest"
import { MemoryRouter, Route, Routes } from "react-router-dom"
import {render, screen, waitFor } from "@testing-library/react"
import CreateAccount from "./CreateAccount"
import { LocationDisplay } from "../../../test/LocationDisplay"
import { userEvent } from "@testing-library/user-event"
import { createAccount } from "../../../services/authService"

vi.mock("../../../services/authService", () => ({
    createAccount: vi.fn(),
}))

function renderCreateAccount() {
    return render(
        <MemoryRouter initialEntries={["/create-account"]}>
            <Routes>
                <Route path="create-account" element={ <CreateAccount />}/>
                <Route path="/login" element={<LocationDisplay />} />
            </Routes>

        </MemoryRouter>
    )
}

describe("Create Account Component", () => {
    beforeEach(() => {
        vi.clearAllMocks();
        localStorage.clear();
    })

    it("renders the create account page correctly", () => {
        renderCreateAccount()

        expect(
            screen.getByRole("heading", {name: "Create Account"})
        )

        expect(
            screen.getByRole("button", {name: "Create Account"})
        ).toBeInTheDocument();
    })

    it("displays the input fields", () => {
            renderCreateAccount();
    
            expect(
                screen.getByLabelText("Email")
            ).toBeInTheDocument();

            expect(
                screen.getByLabelText("Username")
            ).toBeInTheDocument();

            expect(
                screen.getByLabelText("First Name")
            ).toBeInTheDocument();

            expect(
                screen.getByLabelText("Last Name")
            ).toBeInTheDocument();

            expect(
                screen.getByLabelText("Date of Birth")
            ).toBeInTheDocument();

            expect(
                screen.getByLabelText("Belt Rank")
            ).toBeInTheDocument();

            expect(
                screen.getByLabelText("Number of Stripes")
            ).toBeInTheDocument();
    
            expect(
                screen.getByLabelText("Password")
            ).toBeInTheDocument();

            expect(
                screen.getByLabelText("Confirm Password")
            ).toBeInTheDocument();
        })

    it("displays an error message when login fails", async () => {
        const user = userEvent.setup();

        renderCreateAccount();

        await user.click(
            screen.getByRole("button", { name: "Create Account" })
        );

        expect(
            await screen.findByText("'email' is required")
        ).toBeInTheDocument();

        expect(
            await screen.findByText("'email' is required")
        ).toBeInTheDocument();

        expect(
            await screen.findByText("'username' is required")
        ).toBeInTheDocument();

        expect(
            await screen.findByText("'first_name' is required")
        ).toBeInTheDocument();

        expect(
            await screen.findByText("'last_name' is required")
        ).toBeInTheDocument();

        expect(
            await screen.findByText("'dob' is required")
        ).toBeInTheDocument();

        expect(
            await screen.findByText("'belt_rank' is required")
        ).toBeInTheDocument();

        expect(
            await screen.findByText("'stripe_no' is required")
        ).toBeInTheDocument();

        expect(
            await screen.findByText("'password' is required")
        ).toBeInTheDocument();

        expect(
            await screen.findByText("'confirmPassword' is required")
        ).toBeInTheDocument();

        expect(localStorage.getItem("token")).toBeNull();
    });

    // it("successfully creates an account", async () => {
    //     const user = userEvent.setup();

    //     vi.mocked(createAccount).mockResolvedValue({
    //         id: "_id"
    //     });
    //     renderCreateAccount();

    //     await user.type(
    //         screen.getByLabelText("Email"),
    //         "testuser@email.com"
    //     );
    //     await user.type(
    //         screen.getByLabelText("Username"),
    //         "testuser"
    //     );

    //     await user.type(
    //         screen.getByLabelText("First Name"),
    //         "test"
    //     );

    //     await user.type(
    //         screen.getByLabelText("Last Name"),
    //         "user"
    //     );

    //     await user.type(
    //         screen.getByLabelText("Date of Birth"),
    //         "2026-12-13"
    //     );

    //     await user.click(
    //         screen.getByLabelText("Belt Rank"),
    //     )

    //     await user.keyboard(
    //         "{ARROWDOWN}{ENTER}"
    //     )

    //     await user.click(
    //         screen.getByLabelText("Number of Stripes"),
    //     )

    //     await user.keyboard(
    //         "{ARROWDOWN}{ENTER}"
    //     )

    //     await user.type(
    //         screen.getByLabelText("Password"),
    //         "password123"
    //     );

    //     await user.type(
    //         screen.getByLabelText("Confirm Password"),
    //         "password123"
    //     );

    //     await user.click(
    //         screen.getByRole("button", { name: "Create Account" })
    //     );

    //     console.log(
    //         "Actual arguments:",
    //         vi.mocked(createAccount).mock.calls
    //     );

    //     await waitFor(() => {
    //         expect(createAccount).toHaveBeenCalledWith({
    //             email: "testuser@email.com",
    //             username: "testuser",
    //             first_name: "test",
    //             last_name: "user",
    //             dob: "2026-12-13",
    //             belt_rank: "Blue",
    //             stripe_no: 1,
    //             password_hash: "password123",

    //         });
    //     });


    // });
})