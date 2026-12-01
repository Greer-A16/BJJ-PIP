import { Col, Layout, Menu, Row, type MenuProps } from "antd";
import { Outlet } from "react-router-dom";

const { Header, Sider, Content } = Layout;
const items: MenuProps['items'] = ["Item 1", "Item 2", "Item 3"].map((key) => ({
    key,
    label: `nav ${key}`
}))
function AppLayout() {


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
                <Menu items={items} mode="inline" style={{marginTop: "24px"}}>

                </Menu>
            </Sider>
            <Layout>
                <Header style={{background: "#537ECB"}}>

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