import { Component, type CSSProperties} from "react";
import { Button, Card, Space, Tooltip } from "antd";
import { EditOutlined, PlusCircleOutlined, ScheduleOutlined } from '@ant-design/icons';
import TruckService from "../services/truck.service.ts";
import TruckModalForm, { type FormTruckType } from "./TruckModalForm.tsx";

interface ITruckListState {
    trucks: Truck[]
    fetchTrucks: boolean
    formModalShow: boolean
    currentTruck: Truck | null
}
interface ITruckListProps {
    collapsedCard: boolean,
    visible: boolean,
    openNotify?: (options: INotifyOptions) => any,
}

/*type FormTruckType = {
    carNumber: string
    carVendor: string | null
    weight: number | null
}*/

const actionStyle: CSSProperties = {
    fontSize: 16,
}

class TruckList extends Component<ITruckListProps, ITruckListState> {
    state: ITruckListState = {
        trucks: [],
        fetchTrucks: false,
        formModalShow: false,
        currentTruck: null,
    }

    //formModalRef: RefObject<FormInstance<FormTruckType> | null>

    private readonly truckService: TruckService

    constructor(props: ITruckListProps) {
        super(props);
        this.truckService = new TruckService();
        console.log(`constructor of ${TruckList.name}`);
    }

    async componentDidMount() {
        console.log(`component ${TruckList.name} mounted`);
        const trucks = await this.truckService.getList();
        if (trucks) {
            this.setState({ trucks })
        }

        /*this.formModalRef = createRef<FormInstance<FormTruckType>>();
        console.log(this.formModalRef);
        this.formModalRef.current?.setFieldsValue({
            carVendor: null,
            weight: null
        })*/
    }

    async onAddNewTruck(values: FormTruckType) {
        console.log('onAddNewTruck enter values', values);

        const truck = await this.truckService.createTruck(values);
        if (truck) {
            console.log(truck);
            this.setState((state) => ({
                trucks: [...state.trucks, truck],
                formModalShow: false,
            }))
        }
    }

    async onEditTruck(values: FormTruckType) {
        if (!this.state.currentTruck) {
            return;
        }
        const editedTruck = await this.truckService.editTruck(this.state.currentTruck.id, values);
        if (editedTruck) {
            let prevTruckIndex: number | null = null;
            this.state.trucks.find((prevTruck, i) => {
                if (prevTruck.id === editedTruck.id) {
                    prevTruckIndex = i;
                    return true
                }
                return false
            });

            this.setState((prevState) => {
                let updatedTrucks;
                if (prevTruckIndex !== null) {
                    updatedTrucks = [...prevState.trucks];
                    updatedTrucks[prevTruckIndex] = editedTruck;
                }
                return {
                    trucks: updatedTrucks || prevState.trucks,
                    formModalShow: false,
                }
            })

        }
    }

    onEditAction(truck: Truck) {
        this.setState({
            currentTruck: truck,
            formModalShow: true,
        })
    }

    onScheduleAction (truck: Truck) {
        alert('add schedule: ' + truck.isActive);
    }

    onToggleFormModal(modalState?: boolean) {
        this.setState((state) => ({
            currentTruck: modalState === false ? null : state.currentTruck,
            formModalShow: modalState ?? !state.formModalShow,
        }))
    }

    render() {
        return (
            this.props.visible ?
                <>
                    <Space direction={'vertical'} size={12} style={{ width: '100%' }} hidden={!this.props.visible}>
                        {this.state.trucks.map((truck, i) => (
                            <Card style={{ minWidth: this.props.collapsedCard ? 'auto' : 260, margin: '0 auto' }}
                                  actions={[
                                      <Tooltip title={'Редактиовать'}>
                                          <EditOutlined onClick={() => this.onEditAction(truck)} style={actionStyle} />
                                      </Tooltip>,
                                      <Tooltip title={'Забронировать слот'}>
                                          <ScheduleOutlined onClick={() => this.onScheduleAction(truck)} style={actionStyle} />
                                      </Tooltip>
                                  ]}>
                                <Card.Meta
                                    title={(i + 1) + '.' + truck.carNumber}
                                    description={
                                        <>
                                            {truck.carVendor ? <p>марка: {truck.carVendor}</p> : null}
                                            {truck.weight ? <p>вес: {truck.weight}</p> : null}
                                        </>
                                    }
                                />
                            </Card>
                        ))}
                        <Button type={'primary'} size={'large'} icon={<PlusCircleOutlined />} block onClick={() => this.onToggleFormModal(true)}>Добавить грузовик</Button>
                    </Space>
                    <TruckModalForm isOpen={this.state.formModalShow}
                                    initialData={this.state.currentTruck}
                                    onCancel={() => this.onToggleFormModal(false)}
                                    onSubmit={(values: FormTruckType) =>
                                        this.state.currentTruck ? this.onEditTruck(values) : this.onAddNewTruck(values)
                                    }/>
                </>
            : null
        );
    }
}

export default TruckList;