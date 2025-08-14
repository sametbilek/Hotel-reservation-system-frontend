export interface Reservation {
  id: number;
  customerFirstName: string;
  customerLastName: string;
  tckn: string;
  checkInDate: string;  // LocalDate backend’den string olarak gelir
  checkOutDate: string; // LocalDate backend’den string olarak gelir
  totalPrice: number;
  roomNumber: string;
  createdByEmployeeUsername: string;
}
export interface Room {
  id: number;
  roomNumber: string;
  type: string;
  pricePerNight:number;
}
