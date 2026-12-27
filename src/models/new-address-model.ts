export interface NewAddressModel {
    firstName: string;
    lastName: string;
    email: string;
    country: string;
    company?: string;
    state?: string;
    city: string;
    address1: string;
    address2?: string;
    zipCode: string;
    phoneNumber: string;
    faxNumber?: string;
}