import { Component } from "react";
import { EditOutlined, PlusCircleOutlined } from "@ant-design/icons";
import { Button, Card, Space, Tooltip } from "antd";

interface IGateListState {
    gates: Gate[]
}
interface IGateListProps {
    collapsedCard: boolean
    visible: boolean
    openNotify?: (options: INotifyOptions) => any
}

class GateList extends Component<IGateListProps, IGateListState> {
    state: IGateListState = {
        gates: []
    }

    async componentDidMount() {
        const gateResponse = await fetch('//localhost:3000/gates');
        if (gateResponse.ok) {
            const gates: Gate[] = await gateResponse.json()
            this.setState({
                gates
            })
        }
    }

    render() {
        return (
            this.props.visible ?
                <Space direction={'vertical'} size={12} style={{ width: '100%' }} >
                    {this.state.gates.map(gate => (
                        <Card style={{ minWidth: this.props.collapsedCard ? 'auto' : 260, margin: '0 auto' }}
                              actions={[
                                  <Tooltip title={'Редактиовать'}>
                                      <EditOutlined onClick={() => {}} style={{ fontSize: 20 }} />
                                  </Tooltip>,
                              ]}>
                            <Card.Meta
                                title={gate.number}
                                description={
                                    <>
                                        {gate.name ? <p><b>{gate.name}</b></p> : null}
                                    </>
                                }
                            />
                        </Card>
                    ))}
                    <Button type={'primary'} size={'large'} icon={<PlusCircleOutlined />} block>Добавить ворота</Button>
                </Space>
            : null
        );
    }
}

export default GateList;