export interface CreateSlotDto {
  startTime: Date;
  endTime: Date;
  serviceId: number;
}

export interface UpdateSlotDto {
  id: number;
  startTime: Date;
  endTime: Date;
}
