import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Reservation {
    id: bigint;
    contact: string;
    date: string;
    name: string;
    time: string;
    guests: bigint;
}
export type Time = bigint;
export interface ContactSubmission {
    name: string;
    email: string;
    message: string;
    timestamp: Time;
    phone: string;
}
export interface backendInterface {
    getAllContactSubmissions(): Promise<Array<ContactSubmission>>;
    getAllReservations(): Promise<Array<Reservation>>;
    submitContactForm(name: string, email: string, phone: string, message: string): Promise<bigint>;
    submitReservation(name: string, date: string, time: string, guests: bigint, contact: string): Promise<bigint>;
}
