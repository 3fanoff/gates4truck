import { buildMessage, registerDecorator, ValidationOptions } from "class-validator";

export function IsNotBlank(validationOptions?: ValidationOptions) {
    return function (object: Object, propertyName: string) {
        registerDecorator({
            name: 'isNotBlank',
            target: object.constructor,
            propertyName: propertyName,
            options: validationOptions,
            validator: {
                validate(value: any) {
                    console.log(value, typeof value);
                    return typeof value === 'string' && value.trim().length > 0;
                },
                defaultMessage: buildMessage(eachPrefix => eachPrefix + '$property cannot be empty space', validationOptions)
            }
        });
    };
}