import { Component, type CSSProperties } from 'react';
//import './App.css';
import TruckList from "./components/TruckList.tsx";
import { Button, Flex, Layout, Radio } from "antd";
import { MenuFoldOutlined, MenuUnfoldOutlined } from '@ant-design/icons';
import GateList from "./components/GateList.tsx";

interface AppRootState {
    sideMenuCollapsed: boolean,
    activeSiderTab: string,
}

const headerStyle: CSSProperties = {
    color: '#fff',
    display: 'flex',
    height: 64,
    paddingInline: 12,
    lineHeight: '64px',
    backgroundColor: '#4096ff',
    alignItems: 'center',
};

const contentStyle: CSSProperties = {
    textAlign: 'center',
    minHeight: 120,
    color: '#fff',
    backgroundColor: '#0958d9',
};

const siderStyle: CSSProperties = {
    color: '#fff',
    backgroundColor: '#52b6bf',
    overflow: 'auto',
    scrollbarWidth: 'thin',/*
    scrollbarGutter: 'stable',*/
};

const footerStyle: CSSProperties = {
    textAlign: 'center',
    color: '#fff',
    backgroundColor: '#4096ff',
};

const layoutStyle = {
    borderRadius: 8,
    overflow: 'hidden',
    height: '100%',
    //width: 'calc(50% - 8px)',
    //maxWidth: 'calc(50% - 8px)',
};

class App extends Component<any, AppRootState> {
    state = {
        sideMenuCollapsed: false,
        activeSiderTab: 'trucks'
    }

    toggleMenu = () => {
        this.setState((state) => ({
            sideMenuCollapsed: !state.sideMenuCollapsed
        }))
    }

    onChangeSiderTab(key: string) {
        this.setState({
            activeSiderTab: key
        })
    }

    render() {
        return (
            <Layout style={layoutStyle}>
                <Layout.Sider width="20%"
                              style={siderStyle}
                              collapsible={true}
                              trigger={null}
                              collapsed={this.state.sideMenuCollapsed}
                              onCollapse={this.toggleMenu}>
                    <Radio.Group
                        style={{ padding: 10, visibility: this.state.sideMenuCollapsed ? 'hidden': void 0 }}
                        size={'large'}
                        defaultValue={'trucks'}
                        onChange={(e) => this.onChangeSiderTab(e.target.value)}
                        block
                    >
                        <Radio.Button value={'trucks'}>Грузовики</Radio.Button>
                        <Radio.Button value={'gates'}>Ворота</Radio.Button>
                    </Radio.Group>
                    <TruckList collapsedCard={this.state.sideMenuCollapsed} visible={this.state.activeSiderTab === 'trucks'} />
                    <GateList collapsedCard={this.state.sideMenuCollapsed} visible={this.state.activeSiderTab === 'gates'} />
                </Layout.Sider>
                <Layout>
                    <Layout.Header style={headerStyle}>
                        <Button
                            type={'text'}
                            onClick={this.toggleMenu}
                            icon={this.state.sideMenuCollapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                            style={{ height: 56, width: 56, color: '#FFF', fontSize: 24 }}
                        />
                    </Layout.Header>
                    <Layout.Content style={contentStyle}>
                        <Flex gap={"middle"} vertical={false}>

                        </Flex>
                    </Layout.Content>
                    <Layout.Footer style={footerStyle}>Footer</Layout.Footer>
                </Layout>
            </Layout>
        );
    }
}

export default App;
