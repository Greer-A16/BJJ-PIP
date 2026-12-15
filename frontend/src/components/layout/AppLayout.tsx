import { Button, Layout, Menu, type MenuProps } from "antd";
import {Outlet, useLocation, useNavigate } from "react-router-dom";
import { logout } from "../../services/authService";

const { Header, Sider, Content } = Layout;
const items: MenuProps['items'] = [
    {
        key: '/dashboard',
        label: "Dashboard"
    },
    {
        key: '/training-sessions',
        label: "Training Sessions"
    },
    {
        key: '/techniques',
        label: "Techniques"
    },
    {
        key: '/positions',
        label: "Positions"
    },
    {
        key: '/sequences',
        label: "Sequences"
    },
    {
        key: '/my-gyms',
        label: "My Gyms"
    },
    {
        key: '/network',
        label: "Network"
    },
    {
        key: '/my-classes',
        label: "My Classes"
    },
        {
        key: '/matches',
        label: "Matches"
    },
]
function AppLayout() {
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = async () => {
        await logout();
        navigate("/login", { replace: true });
    };

    return (
        <Layout 
            style={{
                minHeight: "100vh",
                width: "100%",
                minWidth: 0,
            }}
        
        >
            <Sider
                width={200}
                breakpoint="lg"
                collapsedWidth={80}
                style={{
                    background: "#192C57",
                }}
            >
                <h1
                    style={{
                        marginTop: "15px",
                        textAlign: "center",
                        color: "white",
                    }}
                >
                    BJJ PIP
                </h1>

                <Menu
                    items={items}
                    mode="inline"
                    selectedKeys={[location.pathname]}
                    onClick={({ key }) => navigate(key)}
                    style={{
                        marginTop: "24px",
                    }}
                />
            </Sider>
            <Layout
                style={{
                    flex: 1,
                    minWidth: 0,
                    minHeight: 0,
                    // width: "100%",
                }}
            >
                <Header
                    style={{
                        background: "#537ECB",
                        display: "flex",
                        justifyContent: "flex-end",
                        alignItems: "center",
                        width: "100%",
                        paddingInline: 24,
                    }}
                >
                    <Button onClick={handleLogout}>
                        Log out
                    </Button>
                </Header>

                <Layout
                    style={{
                        background: "#5a6d97",
                        flex: 1,
                        minWidth: 0,
                        minHeight: 0,
                        padding: 5,
                    }}
                >
                    <Content
                        style={{
                            padding: 24,
                            background: "#2C3E65",
                            borderRadius: 24,
                            width: "100%",
                            minWidth: 0,
                            minHeight: 0,
                            flex: 1,
                            display: "flex",
                            flexDirection: "column",
                            overflow: "hidden",
                            boxSizing: "border-box"
                            // overflowX: "auto",
                        }}
                    >
                        <Outlet />
                    </Content>
                </Layout>
            </Layout>
        </Layout>
    );
}

export default AppLayout;