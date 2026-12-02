import { useEffect } from "react";
import { Button, Layout, Menu, type MenuProps } from "antd";
import { Navigate, Outlet, useNavigate } from "react-router-dom";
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
]
function AppLayout() {
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate("/login", { replace: true });
    };

    return (
        <Layout style={{ minHeight: "100vh" }}>
            <Sider 
                width={200}
                style={{ 
                    background: "#192C57"
                }}
            >
                <h1 
                    style={{ 
                        marginTop: "15px"
                    }}
                >
                    BJJ PIP
                </h1>
                <Menu items={items} mode="inline" style={{marginTop: "24px"}} onClick={({key}) => navigate(key)}>

                </Menu>
            </Sider>
            <Layout>
                <Header style={{background: "#537ECB", display: "flex", justifyContent: "flex-end", alignItems: "center"}}>
                    <Button onClick={handleLogout}>Log out</Button>

                </Header>
                <Layout style={{background: "#5a6d97"}}>
                    <Content
                        style={{
                            padding: 24,
                            background: "#2C3E65",
                            borderRadius: 24,
                            margin: 5,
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