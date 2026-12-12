import { Navigate, Outlet } from "react-router-dom";
import { getToken } from "../../services/authService";
import { jwtDecode} from "jwt-decode"

export default function ProtectedRoute() {
    const token = getToken();

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    try {
        const decoded: any = jwtDecode(token);

        if (decoded.exp * 1000 < Date.now()) {
            return <Navigate to="/login" replace />;
        }
    }
    catch {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
}