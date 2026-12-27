import { NewAddressModel } from "@models/new-address-model";
import {faker} from '@faker-js/faker'

export function createNewAddressData(): NewAddressModel{
    const firstName: string = faker.person.firstName();
    const lastName: string = faker.person.lastName();
    return {
        firstName: firstName,
        lastName: lastName,
        email: firstName+"."+lastName+faker.number.int({min:1234, max:9999})+"@gmail.com",
        country: faker.location.country(),
        city: faker.location.city(),
        address1: faker.location.streetAddress(),
        address2: faker.location.secondaryAddress(),
        zipCode: faker.location.zipCode(),
        phoneNumber: faker.phone.number()
    }
}