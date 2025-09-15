export default class TruckService {

    async getList() {
        const trucksResponse = await fetch('//localhost:3000/trucks');
        if (trucksResponse.ok) {
            const trucks: Truck[] = await trucksResponse.json();
            return trucks;
        }
        return null;
    }

    async createTruck(truckDto: Omit<Truck, 'id'>): Promise<Truck | null> {
        const trucksResponse = await fetch('//localhost:3000/trucks/add', {
            method: 'post',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(truckDto),
        });
        return trucksResponse.ok ? trucksResponse.json() : null;
    }

    async editTruck(id: number, truckDto: Partial<Truck>): Promise<Truck | null> {
        console.log(id, truckDto);
        const editedTruckResponse = await fetch(`//localhost:3000/trucks/${id}`, {
            method: 'put',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(truckDto),
        })
        return editedTruckResponse.ok ? editedTruckResponse.json() : null;
    }

}