import { Component, createRef, type ReactNode } from "react";
import { Button, Form, type FormInstance, Input, Modal } from "antd";
import type { Rule } from "antd/es/form";

export interface IBaseModalFormProps<V extends IFormType = IFormType> {
    isOpen: boolean
    onCancel: () => void
    onSubmit: (values: V) => void
    initialData: V | null
}

export type IFormType = {}

export interface IFormField {
    name: string
    label: string
    rules?: Rule[]
    component?: ReactNode
    normalize?: (value: any, prevValue: any) => any
}


abstract class AbstractBaseModalForm<P extends IBaseModalFormProps<V>, V extends IFormType = IFormType, S = any> extends Component<P, S> {

    abstract get formTitle(): string
    abstract get formSubmitText(): string
    abstract get formFields(): IFormField[]

    formRef = createRef<FormInstance<V>>()

    validateMessages() {
        return {
            required: 'Укажите ${label}!',
            whitespace: 'Поле "${label}" не может быть пустым',
            types: {
                number: 'Поле "${label}" должно быть числом',
            },
            string: {
                max: 'Поле "${label}" должно быть не больше ${max} символов'
            },
        }
    }

    async onSubmit ()  {
        try {
            if (this.formRef.current) {
                const validatedValues = await this.formRef.current.validateFields();
                const preparedValues: V = Object.fromEntries(
                    Object.entries(validatedValues).map(([key, value]) => {
                        return [
                            key,
                            value ?? null
                        ]
                    })
                ) as V;
                console.log('AbstractBaseModalForm values on submit:', preparedValues);
                this.props.onSubmit(preparedValues);
            }
        } catch (error) {
            console.log('Validation failed:', error);
        }
    }

    componentDidUpdate(prevProps: P) {
        if (!this.props.isOpen && prevProps.isOpen) {
            this.formRef.current?.resetFields();
        }
        if (this.props.isOpen && !prevProps.isOpen && this.props.initialData) {
            this.setInitialValues();
        }
    }

    setInitialValues ()  {
        if (this.formRef.current && this.props.initialData) {
            this.formRef.current.setFieldsValue(this.props.initialData);
        }
    }

    render() {
        return (
            <Modal
                title={this.formTitle}
                centered
                open={this.props.isOpen}
                onCancel={() => this.props.onCancel()}
                footer={[
                    <Button key={'cancel'} onClick={() => this.props.onCancel()} type={'default'}>Отменить</Button>,
                    <Button key={'submit'} type={'primary'} onClick={() => this.onSubmit()}>{this.formSubmitText}</Button>
                ]}
                width={1000}
            >
                <Form ref={this.formRef}
                      labelCol={{ span: 8 }}
                      wrapperCol={{ span: 12 }}
                      autoComplete={'off'}
                      validateMessages={this.validateMessages()}>
                    {this.formFields.map((field) => (
                        <Form.Item name={field.name} label={field.label} rules={field.rules} key={field.name} normalize={field.normalize}>
                            {field.component ?? <Input/>}
                        </Form.Item>
                    ))}
                </Form>
            </Modal>
        )
    }
}

export { AbstractBaseModalForm }