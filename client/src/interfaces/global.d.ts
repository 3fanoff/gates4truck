interface INotifyOptions {
    status: 'success' | 'error',
    message: string,
    description: string,
    onClose?: () => any,
}