import { InputNumber } from "antd";
import { AbstractBaseModalForm, type IBaseModalFormProps, type IFormField, type IFormType } from "./AbstractBaseModalForm.tsx";

interface ITruckModalFormProps extends IBaseModalFormProps<FormTruckType> {}

export type FormTruckType = IFormType & {
    carNumber: string
    carVendor: string | null
    weight: number | null
}

class TruckModalForm extends AbstractBaseModalForm<ITruckModalFormProps, FormTruckType> {
    get formTitle() {
        return !this.props.initialData ? 'Создание нового грузовика' : `Редактирование грузовика ${this.props.initialData.carNumber}`
    }

    get formSubmitText() {
        return !this.props.initialData ? 'Создать грузовик' : 'Сохранить изменения'
    }

    get formFields(): IFormField[] {
        return [
            {
                name: 'carNumber',
                label: 'Гос.номер грузовика',
                rules: [
                    { required: true, max: 16, type: 'string', whitespace: true }
                ]
            },
            {
                name: 'carVendor',
                label: 'Марка грузовика',
                rules: [
                    { required: false, max: 32, type: 'string', whitespace: true }
                ]
            },
            {
                name: 'weight',
                label: 'Вес грузовика',
                component: <InputNumber/>,
                rules: [
                    {
                        required: false,
                        type: 'number',
                    }
                ]
            },
        ]
    }
}

export default TruckModalForm